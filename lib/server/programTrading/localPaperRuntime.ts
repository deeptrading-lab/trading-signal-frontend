import { evaluateExits } from "./exitExperiment";
import { collectMinuteRanges, pendingRanges, type CandleCache } from "./minuteRange";
import { readEntryFlow } from "./entryFlow";
import { paperTracks as tracks } from "@/lib/types/programTrading/programTrading";
import { markGap, paperGap } from "./paperGaps";
import { recordLiquidationPoint } from "./dailyLoss";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { withTimeout } from "@/lib/server/bffUtils";
import { isoToKstDate } from "@/lib/api/toss/kst";
import { nextPaperMarketRequestAt, PAPER_MARKET_INTERVAL_MS } from "@/lib/api/toss/paperMarketLimit";
import { COMPARISON_COPY as C, PROGRAM_PAPER_COPY as P } from "@/lib/copy/programTrading/programTrading";
import { PROGRAM_ASSETS_COPY as A } from "@/lib/copy/programTrading/assets";
import type { ExitExperiment, MinuteRange, PaperSessionReview, ProgramTradingAction, Trade, TradingState } from "@/lib/types/programTrading/programTrading";
import { buyCandidates, closeSession, initialState, observePrices, RULES, RULES_VERSION, startSession } from "./engine";
import { assessMarket, compareTracks } from "./comparison";
import { logPaperMarket } from "./marketBudget";
import { openJournal } from "./journal";
import { savePaperResult } from "./reviewHistory";
import { accountPaperDirectories, paperArchiveDirectory, paperSessionDirectory, trimPaperReviews, writePaperReview } from "./sessionStorage";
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
      if (t.lifecycle?.status === "running" && state.marketCheck?.status === "passed") markGap(t, paperGap("restart"));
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
  const branches = ["challenger", "c", "d"] as const;
  const journals = new Map<string, Journal>();

  async function recordTracks(primary: Journal) {
    if (state.marketCheck?.status === "checking" && !completed()) return;
    primary.reconcile(state);
    if (state.lifecycle) await primary.record(state);
    for (const key of branches) {
      const track = state[key];
      if (!track) continue;
      let shadow = journals.get(key);
      if (!shadow) {
        const path = directory + "/" + key;
        await mkdir(path, { recursive: true, mode: 0o700 });
        shadow = await openJournal(path);
        journals.set(key, shadow);
      }
      shadow.reconcile(track);
      await shadow.record(track);
    }
  }
  async function reportTracks(primary: Journal) {
    const failed = new Set<string>();
    for (const key of branches) {
      const track = state[key];
      if (track && (await journals.get(key)?.report(track))?.audit?.issues.length) failed.add(key);
    }
    return primary.report(state, failed.has("challenger"), failed.has("c") || failed.has("d"));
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

  const scheduled = new WeakSet<Trade>();
  let enrichment: { path: string; done: Promise<void>; review?: PaperSessionReview; cache: CandleCache; finalizing?: boolean } = {
    path: directory, done: Promise.resolve(), cache: new Map(),
  };

  function scheduleRanges() {
    const session = state;
    const batches = pendingRanges(session, scheduled);
    const job = enrichment;
    const pendingExits = completed() && !job.finalizing
      ? tracks(session).filter(t => t.exitExperiment?.status === "pending") : [];
    if (!batches.length && !pendingExits.length) return;
    if (pendingExits.length) job.finalizing = true;
    job.done = job.done.then(async () => {
      const results: { targets: typeof batches[number]; ranges: MinuteRange[] }[] = [];
      for (const targets of batches) {
        const ticker = targets[0].trade.ticker;
        const entryAt = Math.min(...targets.map(t => t.trade.evidence!.entryAt!));
        const needsClose = targets.some(t => t.trade.reason !== "last-mark"
          && Math.floor(t.trade.evidence!.observedAt / 60_000) > Math.floor(entryAt / 60_000));
        const ranges = await collectMinuteRanges(ticker, targets, job.cache, needsClose ? entryAt : undefined);
        if (ranges.some(r => r.failed)) logPaperMarket("minute-range-unavailable", { ticker });
        results.push({ targets, ranges });
      }
      const experiments = new Map<TradingState, ExitExperiment>();
      if (pendingExits.length) {
        const last = Math.max(...tracks(session).map(t => Date.parse(t.lifecycle!.finishedAt!)));
        const end = Math.min(last, paperSession(Date.parse(session.lifecycle!.startedAt!)).closeAt);
        for (const track of pendingExits) {
          try {
            experiments.set(track, await evaluateExits(track, end, job.cache));
          } catch {
            experiments.set(track, { status: "missing" });
            logPaperMarket("exit-experiment-unavailable");
          }
        }
        job.cache.clear();
      }
      // 시세 대기는 매매 큐 밖에서 끝낸다. 보관 이동과 파일 교체만 직렬화한다.
      await serial(async () => {
        try {
          for (const [track, experiment] of experiments) track.exitExperiment = experiment;
          for (const { targets, ranges } of results) {
            targets.forEach(({ track, trade }, index) => { track.minuteRanges![trade.id] = ranges[index]; });
          }
          const root = job.path;
          if (tracks(session).every(t => t.lifecycle?.status === "completed")) {
            const review = job.review ?? JSON.parse(await readFile(`${root}/review.json`, "utf8"));
            refreshObservations(session, review);
            await writePaperReview(root, review);
          }
          await writeFile(`${root}/range.tmp`, JSON.stringify(session, null, 2), { mode: 0o600 });
          await rename(`${root}/range.tmp`, `${root}/state.json`);
        } catch {
          logPaperMarket("minute-range-storage-failed");
        }
      });
    }).catch(() => logPaperMarket("minute-range-failed"));
  }

  function refreshObservations(session: TradingState, review: PaperSessionReview) {
    const latest = compareTracks(session);
    if (!latest || !review.comparison) return;
    for (const key of ["a", "b", "c", "d"] as const) {
      const track = review.comparison[key];
      if (track) {
        track.observations = latest[key]?.observations;
        track.exitExperiment = latest[key]?.exitExperiment;
      }
    }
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
    scheduleRanges();
    if (!completed()) return;
    const report = await reportTracks(journal);
    enrichment.review = report;
    if (ownerSub && state.assetSyncStatus !== "saved") {
      await syncAssets();
      await writeFile(`${directory}/state.tmp`, JSON.stringify(state, null, 2), { mode: 0o600 });
      await rename(`${directory}/state.tmp`, `${directory}/state.json`);
    }
    if (report && process.env.PROGRAM_PAPER_RESULT_SYNC === "1" && lastSyncedSession !== report.lifecycle.startedAt) {
      const session = report.lifecycle.startedAt;
      lastSyncedSession = session;
      const source = state;
      void enrichment.done.then(() => {
        refreshObservations(source, report);
        return savePaperResult(report);
      }).catch(error => {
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

  async function readMarket<T>(request: AbortController, promise: Promise<T>, fallback: (error: unknown) => T, budget = MARKET_TIMEOUT_MS) {
    try {
      return await withTimeout(promise, budget);
    } catch (error) {
      return fallback(error);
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

  // 체결 이후 종목당 한 번만 조회한다. 부가 통계 실패가 시세 점검과 주문을 막지 않는다.
  async function collectFlows(session: TradingState, at: number) {
    const buys = tracks(session).flatMap(track => track.trades
      .filter(t => t.side === "buy" && t.evidence?.observedAt === at && t.evidence.candidate?.entryConfirmation?.ticks)
      .map(trade => ({ track, trade })));
    for (const ticker of new Set(buys.map(b => b.trade.ticker))) {
      if (state !== session || completed()) return;
      const matches = buys.filter(b => b.trade.ticker === ticker);
      const trade = matches[0].trade;
      const flow = await readEntryFlow(ticker, trade.evidence!.candidate!.entryConfirmation!.currentAt, trade.price)
        .catch(() => { logPaperMarket("entry-flow-unavailable", { ticker }); });
      if (!flow) continue;
      await serial(async () => {
        if (state !== session || completed()) return;
        for (const { track, trade } of matches) (track.entryFlows ??= {})[trade.id] = flow;
      });
    }
    await serial(async () => {
      if (buys.length && state === session && !completed()) await persist();
    });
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
      // 기존 A/B 후보 조회 일정과 보유 제외 순위를 유지한다. 둘 다 종료되면 C/D가 이어간다.
      const original = live.filter(t => !t.strategy);
      const drivers = original.length ? original : live;
      const priceDrivers = original.some(t => t.positions.length) ? original : live;
      const priceDueAt = Math.min(...priceDrivers.filter(t => t.positions.length).map(t => t.nextPriceAt ?? now));
      const checkPrices = tickers.length > 0 && now >= priceDueAt;
      const checkCandidates = session.minute < RULES.profitCloseMinute && drivers.some(t => t.cash > 0)
        && !drivers.some(t => t.missingPrice) && drivers.some(t => now >= (t.nextCandidateAt ?? now));
      if (!checkPrices && !checkCandidates) return;
      // 매도부터 판단하고, 추가 매수 요청이 다음 매도 점검의 공통 호출 슬롯을 차지하지 않게 한다.
      if (!checkPrices && tickers.length && now + PAPER_MARKET_INTERVAL_MS + MARKET_TIMEOUT_MS >= priceDueAt) return;
      // Leave the final slot available for the market-close liquidation request.
      if (tickers.length && now >= session.closeAt - PAPER_MARKET_INTERVAL_MS) return;
      const request = new AbortController();
      const budget = Math.min(MARKET_TIMEOUT_MS, session.closeAt - now);
      pending = request;
      // Shared inputs: a symbol held only on one track is still eligible on the other.
      const held = new Set(tickers.filter(ticker => drivers.every(t => t.positions.some(p => p.ticker === ticker))));
      let priceFailure: unknown;
      const response = checkPrices
        ? readMarket(request, fetchPaperPrices(tickers, request.signal), error => { priceFailure = error; return new Map(); }, budget).then(prices => ({ prices }))
        : readMarket(request, fetchPaperCandidates(request.signal, drivers[0].entryBaseline, held, checking), error => ({ ...emptyPaperCandidates(), gaps: [paperGap("ranking", error)] }), budget).then(candidates => ({ candidates }));

      void response.then(result => serial(async () => {
        if (pending !== request) return;
        pending = undefined;
        const at = Date.now();
        if (!active().length || at >= session.closeAt || priorDate(at)) return;
        if ("candidates" in result && paperSession(at).minute >= RULES.profitCloseMinute) return;
        markTime(at);
        if ("prices" in result) {
          for (const t of active()) {
            if (!t.positions.length) continue;
            const missing = t.positions.filter(p => {
              const quote = result.prices.get(p.ticker);
              return !quote || quote.at < (p.lastFreshAt ?? 0);
            });
            if (missing.length) markGap(t, paperGap("prices", priceFailure, missing.map(p => p.ticker)));
            observePrices(t, result.prices, at);
            if (!missing.length) recordLiquidationPoint(t, at);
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
            const { gaps, status, diagnostics } = result.candidates;
            if (gaps?.length) {
              for (const gap of gaps) markGap(t, gap);
            } else if (status === "unavailable" || diagnostics?.tradeFailures) {
              markGap(t, paperGap(status === "unavailable" ? "ranking" : "trades"));
            }
            buyCandidates(t, result.candidates, at);
          }
        }
        await persist();
        if ("candidates" in result) void collectFlows(state, at).catch(() => undefined);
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
  scheduleRanges();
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
          enrichment.path = `${archiveDirectory}/${archiveName}`;
          enrichment = { path: directory, done: Promise.resolve(), cache: new Map() };
          state = initialState(now);
          journal = undefined;
          journals.clear();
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
            state.liquidationPoints = [];
            state.c = { ...initialState(now, state.initial), strategy: "C", liquidationPoints: [] };
            state.d = { ...initialState(now, state.initial), strategy: "D", liquidationPoints: [] };
            state.challenger = { ...initialState(now, state.initial), blockedTickers: [], liquidationPoints: [] };
            for (const t of tracks(state)) {
              t.minuteRanges = {};
              t.exitExperiment = { status: "pending" };
            }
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
            if (state.marketCheck?.status === "passed") markGap(t, paperGap("pause"));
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
    download: (kind: "logs" | "review", branch: boolean | "c" | "d" = false) => readFile(`${directory}${branch === true ? "/challenger" : branch ? "/" + branch : ""}/${kind === "logs" ? "trades.jsonl" : "review.json"}`, "utf8"),
  };
}
