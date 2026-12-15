import { isTossConfigured, pickTossArray, tossGet } from "@/lib/api/toss/client";
import { isoToKstDate, isoToKstHm, kstWeekdayKo } from "@/lib/api/toss/kst";
import { PAPER_MARKET_SOURCE } from "@/lib/api/toss/paperMarketLimit";
import { getSymbolName } from "@/lib/api/kis/search";
import { getTossStockMasters } from "@/lib/api/toss/stockMaster";
import type { CandidateSnapshot, ProgramCandidate } from "@/lib/types/programTrading/programTrading";
import { normalizeTrades } from "@/lib/api/toss/trades";
import type { TossTrade } from "@/lib/api/toss/types";
import { logPaperMarket } from "./marketBudget";
import { confirmEntry } from "./entryConfirmation";
import { isEntryChangeAllowed, RULES } from "./engine";

type RankingRow = {
  symbol?: string;
  currency?: string;
  tradingVolume?: string;
  price?: { lastPrice?: string; basePrice?: string; changeRate?: string };
};

export type PaperPrice = { price: number; at: number };

export function paperSession(now = Date.now()) {
  const iso = new Date(now).toISOString();
  const date = isoToKstDate(iso)!;
  const [hour, minute] = isoToKstHm(iso)!.split(":").map(Number);
  const midnight = Date.parse(`${date}T00:00:00+09:00`);
  return {
    date,
    minute: hour * 60 + minute,
    weekend: ["토", "일"].includes(kstWeekdayKo(date)),
    openAt: midnight + RULES.entryStart * 60_000,
    scanAt: midnight + RULES.candidateStart * 60_000,
    closeAt: midnight + RULES.closeMinute * 60_000,
  };
}

export function requireTossPaperConfig() {
  if (!isTossConfigured()) throw new Error("토스 시세용 TOSS_CLIENT_ID와 TOSS_CLIENT_SECRET을 설정해 주세요.");
}

export function emptyPaperCandidates(now = Date.now(), status: CandidateSnapshot["status"] = "unavailable"): CandidateSnapshot {
  return { status, rows: [], checkedAt: new Date(now).toISOString(), expiresAt: new Date(now + RULES.candidateIntervalMs).toISOString() };
}

export async function fetchPaperCandidates(signal: AbortSignal, baseline?: CandidateSnapshot, held = new Set<string>(), checkMarket = false): Promise<CandidateSnapshot> {
  const result = await tossGet<{ rankedAt?: string; rankings?: RankingRow[] }>("/api/v1/rankings", {
    type: "MARKET_TRADING_VOLUME", marketCountry: "KR", duration: "realtime", count: RULES.rankingCount,
  }, PAPER_MARKET_SOURCE, signal);
  const now = Date.now();
  const snapshot = emptyPaperCandidates(now, "empty");
  const rankedAt = Date.parse(result?.rankedAt ?? "");
  const session = paperSession(now);
  if (!Number.isFinite(rankedAt) || rankedAt < session.openAt || rankedAt > now || !Array.isArray(result?.rankings)) return snapshot;

  const candidates: ProgramCandidate[] = [];
  // Count falling and flat stocks too, before the momentum and volume filters.
  const universe = new Map<string, boolean>();
  for (const row of result.rankings.slice(0, RULES.rankingCount)) {
    const ticker = row?.symbol ?? "";
    const volume = Number(row?.tradingVolume);
    const price = Number(row?.price?.lastPrice);
    const previousClose = Number(row?.price?.basePrice);
    const changePercent = Number(row?.price?.changeRate) * 100;
    if (!/^[0-9][A-Z0-9]{5}$/.test(ticker) || row?.currency !== "KRW"
      || !Number.isSafeInteger(volume) || volume <= 0
      || !Number.isSafeInteger(price) || price <= 0) continue;
    if (checkMarket && Number.isSafeInteger(previousClose) && previousClose > 0 && !universe.has(ticker)) {
      universe.set(ticker, price > previousClose);
    }
    if (volume < RULES.minVolume || !isEntryChangeAllowed(changePercent)) continue;
    candidates.push({
      ticker, name: getSymbolName(ticker) || ticker, price, changePercent, previousClose: previousClose > 0 ? previousClose : 0,
      sources: ["volume"], volume,
    });
  }
  candidates.sort((a, b) => b.volume! - a.volume! || a.ticker.localeCompare(b.ticker));
  let masters: Awaited<ReturnType<typeof getTossStockMasters>>;
  try {
    const symbols = checkMarket ? [...universe.keys()] : candidates.map(row => row.ticker);
    masters = await getTossStockMasters(symbols, PAPER_MARKET_SOURCE, signal);
  } catch {
    // 기업 주식인지 확인할 수 없으면 추정으로 매수하지 않는다.
    return emptyPaperCandidates(Date.now());
  }
  const isTradableStock = (ticker: string) => {
    const master = masters.get(ticker);
    return master?.securityType?.toUpperCase() === "STOCK" && !master.koreanMarketDetail?.krxTradingSuspended;
  };
  if (checkMarket) {
    const stocks = [...universe].filter(([ticker]) => isTradableStock(ticker));
    snapshot.breadth = { total: stocks.length, rising: stocks.filter(([, rising]) => rising).length };
  }
  const unique = new Map<string, ProgramCandidate>();
  for (const row of candidates) {
    const master = masters.get(row.ticker);
    if (!master || !isTradableStock(row.ticker)) continue;
    if (!held.has(row.ticker) && !unique.has(row.ticker)) unique.set(row.ticker, {
      ...row, name: master.name?.trim() || master.englishName?.trim() || row.name, rank: unique.size + 1,
    });
  }
  const diagnostics = { rankingAgeMs: Date.now() - rankedAt, volumeCandidates: candidates.length, stockCandidates: unique.size };
  const selected: CandidateSnapshot = { ...snapshot, diagnostics, status: unique.size ? "ready" : "empty", rankedAt: result.rankedAt, rows: [...unique.values()] };
  if (Date.now() - rankedAt > RULES.entryRankingFreshnessMs) {
    logPaperMarket("candidate-ranking-stale", diagnostics);
    return { ...emptyPaperCandidates(Date.now()), diagnostics };
  }
  const baselineAt = Date.parse(baseline?.rankedAt ?? "");
  const age = Date.now() - baselineAt;
  if (!baseline || !Number.isFinite(baselineAt) || age < RULES.entryLookbackMs || age > RULES.entryBaselineMaxAgeMs) {
    logPaperMarket("candidate-baseline", diagnostics);
    return { ...selected, phase: "baseline" };
  }
  const previous = new Map(baseline.rows.map(row => [row.ticker, row]));
  let risingCandidates = 0;
  const checks = await Promise.allSettled(selected.rows.map(async candidate => {
    const prior = previous.get(candidate.ticker);
    if (!prior || candidate.price <= prior.price) return null;
    risingCandidates++;
    const raw = await tossGet<TossTrade[]>("/api/v1/trades", { symbol: candidate.ticker, count: RULES.entryTradesCount }, PAPER_MARKET_SOURCE, signal);
    signal.throwIfAborted();
    const confirmed = confirmEntry(candidate, prior, baselineAt, normalizeTrades(raw), Date.now());
    return confirmed && isEntryChangeAllowed(confirmed.changePercent) ? confirmed : null;
  }));
  signal.throwIfAborted();
  const rows = checks.flatMap(check => check.status === "fulfilled" && check.value ? [check.value] : []);
  const confirmationDiagnostics = { ...diagnostics, risingCandidates, confirmedCandidates: rows.length, tradeFailures: checks.filter(check => check.status === "rejected").length };
  logPaperMarket("candidate-confirmed", confirmationDiagnostics);
  return { ...selected, diagnostics: confirmationDiagnostics, phase: "confirmed", rows, status: rows.length ? "ready" : "empty", checkedAt: new Date().toISOString() };
}

export async function fetchPaperPrices(tickers: string[], signal: AbortSignal): Promise<Map<string, PaperPrice>> {
  const response = await tossGet<unknown>("/api/v1/prices", { symbols: tickers.join(",") }, PAPER_MARKET_SOURCE, signal);
  const rows = pickTossArray<{ symbol?: string; lastPrice?: string; currency?: string; timestamp?: string }>(response, "prices");
  const symbols = new Set(tickers);
  const now = Date.now();
  const { openAt } = paperSession(now);
  const result = new Map<string, PaperPrice>();
  for (const row of rows) {
    const ticker = row?.symbol ?? "";
    const price = Number(row?.lastPrice);
    const at = Date.parse(row?.timestamp ?? "");
    if (!symbols.has(ticker) || row.currency !== "KRW" || !Number.isSafeInteger(price) || price <= 0
      || !Number.isFinite(at) || at < openAt || at > now || now - at > RULES.priceFreshnessMs || at <= (result.get(ticker)?.at ?? 0)) continue;
    result.set(ticker, { price, at });
  }
  return result;
}
