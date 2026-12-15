import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { withTimeout } from "@/lib/server/bffUtils";
import { isoToKstDate } from "@/lib/api/toss/kst";
import { nextPaperMarketRequestAt, PAPER_MARKET_INTERVAL_MS } from "@/lib/api/toss/paperMarketLimit";
import { COMPARISON_COPY as C, PROGRAM_PAPER_COPY as P } from "@/lib/copy/programTrading/programTrading";
import { PROGRAM_ASSETS_COPY as A } from "@/lib/copy/programTrading/assets";
import type { ProgramTradingAction, TradingState } from "@/lib/types/programTrading/programTrading";
import { buyCandidates, closeSession, initialState, observePrices, RULES, RULES_VERSION, startSession } from "./engine";
import { assessMarket, compareTracks } from "./comparison";
import { logPaperMarket } from "./marketBudget";
import { openJournal } from "./journal";
import { savePaperResult } from "./reviewHistory";
import { accountPaperDirectories, paperArchiveDirectory, paperSessionDirectory, trimPaperReviews } from "./sessionStorage";
import { readProgramAssets, saveProgramAssets } from "./assetsStore";
import { emptyPaperCandidates, fetchPaperCandidates, fetchPaperPrices, paperSession, requireTossPaperConfig } from "./tossPaper";

const MARKET_TIMEOUT_MS = 5_000;

const registry = globalThis as typeof globalThis & {
  localTossPaperRuntime?: ReturnType<typeof createRuntime>;
  localAccountPaperRuntimes?: Map<string, ReturnType<typeof createRuntime>>;
};

export function getLocalPaperRuntime(ownerSub?: string) {
  if (ownerSub) {
    const accounts = registry.localAccountPaperRuntimes ??= new Map();
    const key = accountPaperDirectories(ownerSub).directory;
    let runtime = accounts.get(key);
    if (!runtime) {
      runtime = createRuntime(ownerSub).catch(error => { accounts.delete(key); throw error; });
      accounts.set(key, runtime);
    }
    return runtime;
  }
  return registry.localTossPaperRuntime ??= createRuntime().catch(error => {
    delete registry.localTossPaperRuntime;
    throw error;
  });
}

function tracks(state: TradingState) {
  return state.challenger ? [state, state.challenger] : [state];
}

function busy(state: TradingState) {
  return tracks(state).some(t => t.running || t.positions.length || t.lifecycle?.status === "running" || t.lifecycle?.status === "stopping");
}

async function createRuntime(ownerSub?: string) {
  const { directory, archiveDirectory } = ownerSub ? accountPaperDirectories(ownerSub)
    : { directory: paperSessionDirectory, archiveDirectory: paperArchiveDirectory };
  requireTossPaperConfig();
  await mkdir(directory, { recursive: true, mode: 0o700 });
  let state = initialState();
  try {
    const saved: TradingState = JSON.parse(await readFile(`${directory}/state.json`, "utf8"));
    if (saved.version !== 1 || saved.executionMode !== "toss-paper") throw new Error("invalid state");
    state = { ...saved, running: false };
    if (!state.lifecycle && !state.marketCheck) state = initialState();
    for (const t of tracks(state)) {
      t.running = false;
      if (t.lifecycle?.status === "running" && state.marketCheck?.status === "passed") t.dataGap = true;
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }

  const unfinished = () => tracks(state).filter(t => t.lifecycle && t.lifecycle.status !== "completed");
  const completed = () => tracks(state).every(t => t.lifecycle?.status === "completed");
  const active = () => unfinished().filter(t => t.running);
  const holdings = () => [...new Set(unfinished().flatMap(t => t.positions.map(p => p.ticker)))];
  type Journal = Awaited<ReturnType<typeof openJournal>>;
  let journal: Journal | undefined = await openJournal(directory);
  let shadow: Journal | undefined;

  async function recordTracks(primary: Journal) {
    if (state.marketCheck?.status === "checking" && !completed()) return;
    primary.reconcile(state);
    if (state.lifecycle) await primary.record(state);
    if (state.challenger) {
      const path = directory + "/challenger";
      if (!shadow) {
        await mkdir(path, { recursive: true, mode: 0o700 });
        shadow = await openJournal(path);
      }
      shadow.reconcile(state.challenger);
      await shadow.record(state.challenger);
    }
  }
  async function reportTracks(primary: Journal) {
    const b = state.challenger && await shadow?.report(state.challenger);
    return primary.report(state, !!b?.audit?.issues.length);
  }
  await recordTracks(journal);

  let queue = Promise.resolve();
  let pending: AbortController | undefined;
  let closing: Promise<void> | undefined;
  let requiresRestart = false;
  let lastSyncedSession: string | null = null;
  let lastAssetSyncAt = 0;

  function serial<T>(fn: () => T | Promise<T>) {
    const next = queue.then(fn);
    queue = next.then(() => undefined, () => {
      pending?.abort();
      for (const t of tracks(state)) t.running = false;
      state.lastError = P.storageError;
    });
    return next;
  }

  async function persist() {
    if (!journal) {
      await mkdir(directory, { recursive: true, mode: 0o700 });
      journal = await openJournal(directory);
    }
    // The snapshot contains the full ledger and can replay any journal writes interrupted by a restart.
    await writeFile(`${directory}/state.tmp`, JSON.stringify(state, null, 2), { mode: 0o600 });
    await rename(`${directory}/state.tmp`, `${directory}/state.json`);
    await recordTracks(journal);
    if (!completed()) return;
    const report = await reportTracks(journal);
    if (ownerSub && state.assetSyncStatus !== "saved") {
      await syncAssets();
      await writeFile(`${directory}/state.tmp`, JSON.stringify(state, null, 2), { mode: 0o600 });
      await rename(`${directory}/state.tmp`, `${directory}/state.json`);
    }
    if (report && process.env.PROGRAM_PAPER_RESULT_SYNC === "1" && lastSyncedSession !== report.lifecycle.startedAt) {
      const session = report.lifecycle.startedAt;
      lastSyncedSession = session;
      void savePaperResult(report).catch(error => {
        if (lastSyncedSession === session) lastSyncedSession = null;
        logPaperMarket("result-sync-failed", { reason: error instanceof Error ? error.message : undefined });
      });
    }
    await trimPaperReviews(true, archiveDirectory);
  }

  async function syncAssets() {
    const lifecycle = state.lifecycle;
    if (!ownerSub || lifecycle?.status !== "completed" || !lifecycle.startedAt || !lifecycle.finishedAt || lifecycle.afterBalance === null) return;
    lastAssetSyncAt = Date.now();
    state.assetSyncStatus = "pending";
    try {
      await saveProgramAssets(ownerSub, lifecycle.afterBalance, { startedAt: lifecycle.startedAt, finishedAt: lifecycle.finishedAt });
      state.assetSyncStatus = "saved";
      delete state.assetSyncError;
    } catch {
      state.assetSyncStatus = "error";
      state.assetSyncError = A.syncError;
    }
  }

  function snapshot(now = Date.now()) {
    const session = paperSession(now);
    let startBlockReason: string | undefined;
    if (requiresRestart) startBlockReason = P.restartRequired;
    else if (state.lifecycle && state.policyVersion !== RULES_VERSION) startBlockReason = P.legacySession;
    else if (state.marketCheck?.status === "weak" && state.marketCheck.date === session.date) startBlockReason = state.marketCheck.message;
    else if (session.weekend) startBlockReason = P.weekend;
    else if (now < session.openAt || session.minute >= RULES.profitCloseMinute) startBlockReason = P.outsideHours;
    const marketCheck = state.lifecycle || state.marketCheck?.date === session.date ? state.marketCheck : undefined;
    return structuredClone({ ...state, minute: session.minute, marketCheck, startBlockReason, comparison: compareTracks(state) });
  }

  function markTime(now: number) {
    for (const t of unfinished()) {
      t.minute = paperSession(now).minute;
      t.updatedAt = new Date(now).toISOString();
      t.lastStepAt = now;
    }
  }

  function priorDate(now: number) {
    return state.lifecycle && isoToKstDate(state.lifecycle.startedAt ?? undefined) !== paperSession(now).date;
  }

  async function readMarket<T>(request: AbortController, promise: Promise<T>, fallback: () => T, budget = MARKET_TIMEOUT_MS) {
    try {
      return await withTimeout(promise, budget);
    } catch {
      return fallback();
    } finally {
      request.abort();
    }
  }

  async function beginClose(cause: "manual" | "close", now: number, allowLookup: boolean) {
    if (!unfinished().length || closing || state.lastError) return;
    pending?.abort();
    pending = undefined;
    for (const t of unfinished()) {
      t.running = false;
      t.lifecycle!.status = "stopping";
      t.lifecycle!.stopCause ??= cause;
      t.lifecycle!.stopRequestedAt ??= new Date(now).toISOString();
    }
    markTime(now);
    await persist();

    const tickers = holdings();
    const request = new AbortController();
    const result = allowLookup && tickers.length && Date.now() >= nextPaperMarketRequestAt()
      ? readMarket(request, fetchPaperPrices(tickers, request.signal), () => new Map())
      : Promise.resolve(new Map());
    closing = result.then(prices => serial(async () => {
      const at = Date.now();
      markTime(at);
      for (const t of unfinished()) closeSession(t, prices, cause, at);
      await persist();
    })).catch(() => undefined).finally(() => { closing = undefined; });
  }

  async function rejectStart(check: NonNullable<TradingState["marketCheck"]>, now: number) {
    // No ledger or balance write for a rejected preflight.
    state = { ...initialState(now, state.initial), marketCheck: check };
    await persist();
  }

  function tick() {
    void serial(async () => {
      const now = Date.now();
      const session = paperSession(now);
      if (completed() && ownerSub && state.assetSyncStatus !== "saved" && now - lastAssetSyncAt >= 30_000) {
        await persist();
        return;
      }
      if (!unfinished().length || closing || state.lastError) return;
      const expiredDate = priorDate(now);
      const stopping = unfinished().find(t => t.lifecycle?.status === "stopping");
      if (stopping || expiredDate || now >= session.closeAt) {
        const cause = stopping?.lifecycle?.stopCause === "manual" ? "manual" : "close";
        await beginClose(cause, now, !stopping && !expiredDate && !session.weekend
          && now < session.closeAt + MARKET_TIMEOUT_MS && state.policyVersion === RULES_VERSION);
        return;
      }
      if (!active().length || pending || now < session.scanAt || state.policyVersion !== RULES_VERSION) return;
      const checking = state.marketCheck?.status === "checking";
      const deadline = (state.nextCandidateAt ?? now) + PAPER_MARKET_INTERVAL_MS + MARKET_TIMEOUT_MS;
      if (checking && (session.minute >= RULES.profitCloseMinute || now > deadline)) {
        await rejectStart(assessMarket(emptyPaperCandidates(), session.date, now), now);
        return;
      }
      if (session.minute >= RULES.profitCloseMinute) {
        const positive = active().filter(t => !t.positions.length && t.cash > t.lifecycle!.beforeBalance);
        if (positive.length) {
          markTime(now);
          for (const t of positive) closeSession(t, new Map(), "afternoon-profit", now);
          await persist();
        }
      }
      if (now < nextPaperMarketRequestAt()) return;
      const tickers = holdings();
      const live = active();
      const priceDueAt = Math.min(...live.filter(t => t.positions.length).map(t => t.nextPriceAt ?? now));
      const checkPrices = tickers.length > 0 && now >= priceDueAt;
      const checkCandidates = session.minute < RULES.profitCloseMinute && live.some(t => t.cash > 0)
        && !live.some(t => t.missingPrice) && live.some(t => now >= (t.nextCandidateAt ?? now));
      if (!checkPrices && !checkCandidates) return;
      // 매도부터 판단하고, 추가 매수 요청이 다음 매도 점검의 공통 호출 슬롯을 차지하지 않게 한다.
      if (!checkPrices && tickers.length && now + PAPER_MARKET_INTERVAL_MS + MARKET_TIMEOUT_MS >= priceDueAt) return;
      // Leave the final slot available for the market-close liquidation request.
      if (tickers.length && now >= session.closeAt - PAPER_MARKET_INTERVAL_MS) return;
      const request = new AbortController();
      const budget = Math.min(MARKET_TIMEOUT_MS, session.closeAt - now);
      pending = request;
      // Shared inputs: a symbol held only on one track is still eligible on the other.
      const held = new Set(tickers.filter(ticker => live.every(t => t.positions.some(p => p.ticker === ticker))));
      const response = checkPrices
        ? readMarket(request, fetchPaperPrices(tickers, request.signal), () => new Map(), budget).then(prices => ({ prices }))
        : readMarket(request, fetchPaperCandidates(request.signal, live[0].entryBaseline, held, checking), emptyPaperCandidates, budget).then(candidates => ({ candidates }));

      void response.then(result => serial(async () => {
        if (pending !== request) return;
        pending = undefined;
        const at = Date.now();
        if (!active().length || at >= session.closeAt || priorDate(at)) return;
        if ("candidates" in result && paperSession(at).minute >= RULES.profitCloseMinute) return;
        markTime(at);
        if ("prices" in result) {
          for (const t of active()) {
            if (t.positions.length) observePrices(t, result.prices, at);
          }
        } else {
          if (checking) {
            const check = assessMarket(result.candidates, session.date, at);
            if (check.status !== "passed") {
              await rejectStart(check, at);
              return;
            }
            state.marketCheck = check;
          }
          for (const t of active()) {
            if (result.candidates.status === "unavailable" || result.candidates.diagnostics?.tradeFailures) t.dataGap = true;
            buyCandidates(t, result.candidates, at);
          }
        }
        await persist();
      })).catch(() => undefined);
    }).catch(() => undefined);
  }

  if (completed()) {
    // Recover a completed snapshot if the process exited before the review was written.
    try {
      await readFile(`${directory}/review.json`, "utf8");
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
      await reportTracks(journal);
    }
  }
  setInterval(tick, 1_000).unref();
  tick();

  return {
    async snapshot() { return snapshot(); },
    async saveAssets(amount: number) {
      const result = await serial(async () => {
        if (!ownerSub) return { error: A.accountOnly };
        if (busy(state)) return { error: A.locked };
        try {
          await saveProgramAssets(ownerSub, amount);
          return { assets: await readProgramAssets(ownerSub) };
        } catch { return { error: A.database }; }
      });
      if (result.error) throw new Error(result.error);
      return result.assets!;
    },
    async withIdleForImprovement(apply?: () => Promise<void>) {
      const result = await serial(async () => {
        if (busy(state)) return { idle: false };
        for (const runtime of registry.localAccountPaperRuntimes?.values() ?? []) {
          const other = await (await runtime).snapshot();
          if (busy(other)) return { idle: false };
        }
        try {
          if (apply) {
            await apply();
            requiresRestart = true;
          }
          return { idle: true };
        } catch (error) {
          return { idle: true, error };
        }
      });
      if ("error" in result) throw result.error;
      return result.idle;
    },
    async run(action: ProgramTradingAction) {
      const result = await serial(async () => {
        const now = Date.now();
        const session = paperSession(now);
        if (action === "sync-assets") {
          if (!completed()) return { error: A.syncBeforeNew };
          await persist();
          return { state: snapshot(now) };
        }
        if (state.lastError) return { error: state.lastError };
        if (action === "new-session") {
          if (!completed() || busy(state)) return { error: P.finishBeforeNew };
          if (ownerSub && state.assetSyncStatus !== "saved") return { error: A.syncBeforeNew };
          await mkdir(archiveDirectory, { recursive: true, mode: 0o700 });
          const archiveName = `${new Date(now).toISOString().replaceAll(":", "-")}-${randomUUID()}`;
          await rename(directory, `${archiveDirectory}/${archiveName}`);
          state = initialState(now);
          journal = undefined;
          shadow = undefined;
        } else if (action === "start") {
          const reason = snapshot(now).startBlockReason;
          if (reason) return { error: reason };
          if (state.lifecycle && (!unfinished().length || unfinished().some(t => t.lifecycle?.status !== "running") || priorDate(now))) return { error: P.finishBeforeNew };
          if (ownerSub && !state.lifecycle) {
            let assets;
            try { assets = await readProgramAssets(ownerSub); }
            catch { return { error: A.database }; }
            if (assets.amount === 0) return { error: A.noCapital };
            state = initialState(now, assets.amount);
          }
          if (!state.lifecycle) {
            state.marketCheck = { status: "checking", date: session.date, message: C.checkingNow };
            state.challenger = { ...initialState(now, state.initial), blockedTickers: [] };
          }
          for (const t of tracks(state)) {
            if (t.lifecycle?.status !== "completed") startSession(t, session.scanAt, now);
          }
          markTime(now);
          await persist();
        } else if (action === "pause" && active().length) {
          pending?.abort();
          pending = undefined;
          for (const t of active()) {
            t.running = false;
            if (state.marketCheck?.status === "passed") t.dataGap = true;
          }
          markTime(now);
          await persist();
        } else if (action === "flatten") {
          await beginClose("manual", now, !priorDate(now) && now < session.closeAt && state.policyVersion === RULES_VERSION);
        }
        return { state: snapshot(now) };
      });
      if (action === "start" && !result.error) tick();
      return result;
    },
    download: (kind: "logs" | "review", challenger = false) => readFile(`${directory}${challenger ? "/challenger" : ""}/${kind === "logs" ? "trades.jsonl" : "review.json"}`, "utf8"),
  };
}
