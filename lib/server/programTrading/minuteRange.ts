import { fetchCandlesPage } from "@/lib/api/toss/candles";
import { nextCandleSlotAt } from "@/lib/api/toss/candleRateLimit";
import { delay } from "@/lib/server/bffUtils";
import { paperTracks, type MinuteRange, type Trade, type TradingState } from "@/lib/types/programTrading/programTrading";

const minute = 60_000;
const pageSize = 200;
type Window = { start: number; end: number };
type Target = Window & { track: TradingState; trade: Trade };
type Bar = { high: number; low: number; close?: number };
// 봉 종료 시각별로 한 번만 조회한다. null은 이미 조회한 누락 분이다.
export type CandleCache = Map<string, Map<number, Bar | null>>;

// 토스 주식 1분봉 timestamp는 종료 시각이고 before는 상한을 포함한다. 모의 체결 사이에 온전히 포함된 분만 사용한다.
export function holdingWindow(entryAt: number, exitAt: number): Window {
  const start = Math.ceil(entryAt / minute) * minute;
  const end = Math.floor(exitAt / minute) * minute;
  return { start, end: Math.max(start, end) };
}

async function readPage(ticker: string, end: number, count: number) {
  for (let attempt = 0; ; attempt++) {
    const wait = nextCandleSlotAt() - Date.now();
    if (wait > 0) await delay(wait);
    try {
      return await fetchCandlesPage(ticker, "1m", {
        before: new Date(end).toISOString(), count, source: "program-paper",
      });
    } catch (error) {
      const status = (error as { status?: number })?.status;
      if (attempt || (status !== 429 && status !== 503)) throw error;
      // 실제 429 대기 시간과 지수 백오프는 공통 캔들 제한기가 관리한다.
      if (nextCandleSlotAt() <= Date.now()) await delay(1_000);
    }
  }
}

export async function loadMinutes(cache: CandleCache, ticker: string, start: number, end: number) {
  const bars = cache.get(ticker) ?? new Map<number, Bar | null>();
  cache.set(ticker, bars);
  let failed = false;
  for (let before = end; before > start;) {
    if (bars.has(before)) {
      before -= minute;
      continue;
    }
    let count = 1;
    while (count < pageSize && before - count * minute > start && !bars.has(before - count * minute)) count++;
    for (let i = 0; i < count; i++) bars.set(before - i * minute, null);
    try {
      const page = await readPage(ticker, before, count);
      for (const candle of page.candles ?? []) {
        const at = Date.parse(candle.timestamp ?? "");
        const high = Number(candle.highPrice), low = Number(candle.lowPrice), close = Number(candle.closePrice);
        if (!Number.isFinite(at) || at % minute || at <= before - count * minute || at > before
          || !Number.isFinite(high) || !(low > 0 && low <= high)) continue;
        bars.set(at, { high, low, close: close >= low && close <= high ? close : undefined });
      }
    } catch {
      failed = true;
      break;
    }
    before -= count * minute;
  }
  return { bars, failed };
}

export async function collectMinuteRanges(ticker: string, windows: Window[], cache: CandleCache = new Map(), entryAt?: number) {
  const end = Math.max(...windows.map(w => w.end));
  const start = Math.min(...windows.map(w => w.start));
  const { bars, failed } = await loadMinutes(cache, ticker, entryAt == null ? start : Math.floor(entryAt / minute) * minute, end);
  return windows.map(({ start, end }) => {
    const range: MinuteRange = { expected: (end - start) / minute, received: 0, failed: failed && start < end };
    for (let at = start; at < end; at += minute) {
      const bar = bars.get(at + minute);
      if (!bar) continue;
      range.high = Math.max(range.high ?? bar.high, bar.high);
      range.low = Math.min(range.low ?? bar.low, bar.low);
      range.received++;
    }
    return range;
  });
}

// 동일 시점에 매도한 여러 전략이 한 요청을 공유한다. 거래별 범위는 따로 계산한다.
export function pendingRanges(session: TradingState, scheduled: WeakSet<Trade>) {
  const groups = new Map<string, Target[]>();
  for (const track of paperTracks(session)) {
    if (!track.minuteRanges) continue;
    for (const trade of track.trades) {
      const evidence = trade.evidence;
      if (trade.side !== "sell" || !evidence?.entryAt || track.minuteRanges[trade.id] || scheduled.has(trade)) continue;
      const end = trade.reason === "last-mark" ? evidence.excursion?.lastAt ?? evidence.entryAt : evidence.observedAt;
      if (!Number.isFinite(end - evidence.entryAt) || end - evidence.entryAt > 24 * 60 * minute) continue;
      const window = holdingWindow(evidence.entryAt, end);
      const key = trade.ticker + "/" + window.end;
      const group = groups.get(key) ?? [];
      group.push({ track, trade, ...window });
      groups.set(key, group);
      scheduled.add(trade);
    }
  }
  return [...groups.values()];
}
