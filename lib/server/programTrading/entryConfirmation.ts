import type { EntryConfirmation, ProgramCandidate } from "@/lib/types/programTrading/programTrading";
import type { Trade } from "@/lib/types/stock/trades";
import { deriveTradeStrength } from "@/lib/api/toss/tradeStrength";

export const ENTRY_RULES = {
  entryLookbackMs: 60_000,
  entryFreshnessMs: 15_000,
  entryRankingFreshnessMs: 60_000,
  entryBaselineMaxAgeMs: 120_000,
  entryTradesCount: 50,
  entryMinSamples: 10,
} as const;

export function isEntryConfirmed(candidate: ProgramCandidate, now: number) {
  const e = candidate.entryConfirmation;
  if (!e || e.method !== "tick-rule" || e.isApproximation !== true) return false;
  return [e.baselineAt, e.baselinePrice, e.currentAt, e.currentPrice, e.buyVolume, e.sellVolume, e.sampleCount, candidate.price, candidate.previousClose].every(Number.isFinite)
    && e.baselinePrice > 0 && candidate.previousClose > 0
    && e.currentPrice === candidate.price && e.currentPrice > e.baselinePrice
    && now - e.baselineAt >= ENTRY_RULES.entryLookbackMs
    && now - e.baselineAt <= ENTRY_RULES.entryBaselineMaxAgeMs
    && e.currentAt > e.baselineAt && e.currentAt <= now
    && now - e.currentAt <= ENTRY_RULES.entryFreshnessMs
    && e.buyVolume > e.sellVolume && e.sellVolume >= 0
    && e.sampleCount >= ENTRY_RULES.entryMinSamples;
}

/** 1분 전 랭킹 가격과 최신 체결가를 비교한다. 수급은 최근 1분 내 최대 50체결의 틱룰 추정치다. */
export function confirmEntry(candidate: ProgramCandidate, baseline: ProgramCandidate, baselineAt: number, trades: Trade[], now: number): ProgramCandidate | null {
  if (candidate.previousClose !== baseline.previousClose) return null;
  // 토스는 최신순으로 반환한다. 뒤집은 뒤 stable 정렬해 같은 초 내 공급자 순서를 보존한다.
  const recent = [...trades].reverse().filter(trade => {
    const at = Date.parse(trade.timestamp);
    return Number.isFinite(at) && at > now - ENTRY_RULES.entryLookbackMs && at <= now
      && Number.isSafeInteger(trade.price) && trade.price > 0
      && Number.isSafeInteger(trade.volume) && trade.volume > 0;
  }).sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp));
  const latest = recent.at(-1);
  if (!latest) return null;
  const strength = deriveTradeStrength(recent);
  const entryConfirmation: EntryConfirmation = {
    ticks: recent.map(({ timestamp, price, volume }) => ({ at: Date.parse(timestamp), price, volume })),
    baselineAt, baselinePrice: baseline.price, currentAt: Date.parse(latest.timestamp), currentPrice: latest.price,
    buyVolume: strength.buyVolume, sellVolume: strength.sellVolume, sampleCount: strength.sampleCount,
    method: strength.method, isApproximation: strength.isApproximation,
  };
  const confirmed = { ...candidate, price: latest.price, changePercent: (latest.price / candidate.previousClose - 1) * 100, entryConfirmation };
  return isEntryConfirmed(confirmed, now) ? confirmed : null;
}
