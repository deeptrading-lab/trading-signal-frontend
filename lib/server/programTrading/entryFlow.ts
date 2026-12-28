import { fetchCandlesPage } from "@/lib/api/toss/candles";
import type { TossCandle } from "@/lib/api/toss/types";
import { isoToKstDate } from "@/lib/api/toss/kst";
import type { Excursion, EntryFlow, TradeObservation, TradingState } from "@/lib/types/programTrading/programTrading";

const minute = 60_000;
const pct = (price: number, base: number) => (price / base - 1) * 100;

// 진입 분의 미완성 봉과 전일 봉은 제외한다. 누락된 분은 앞뒤 봉으로 대체하지 않는다.
export function measureFlow(candles: TossCandle[], at: number, price: number): EntryFlow {
  const end = Math.floor(at / minute) * minute;
  const date = isoToKstDate(new Date(at).toISOString());
  const byTime = new Map(candles.filter(c => isoToKstDate(c.timestamp) === date)
    .map(c => [Date.parse(c.timestamp!), c]));
  // 토스 주식 1분봉은 [timestamp - 1분, timestamp) 구간이다.
  const previous = Array.from({ length: 10 }, (_, i) => byTime.get(end - i * minute));
  function change(n: number) {
    const open = Number(previous[n - 1]?.openPrice);
    return Number.isFinite(open) && open > 0 ? pct(price, open) : undefined;
  }
  const volumes = previous.slice(0, 5).map(c => c?.volume?.trim() ? Number(c.volume) : NaN);
  const highs = previous.map(c => Number(c?.highPrice));
  return {
    change3: change(3), change5: change(5), change10: change(10),
    volume5: volumes.every(v => Number.isSafeInteger(v) && v >= 0) ? volumes.reduce((a, b) => a + b, 0) : undefined,
    fromHigh10: highs.every(h => Number.isFinite(h) && h > 0) ? pct(price, Math.max(...highs)) : undefined,
  };
}

export async function readEntryFlow(ticker: string, at: number, price: number) {
  const before = new Date(Math.floor(at / minute) * minute).toISOString();
  const page = await fetchCandlesPage(ticker, "1m", { before, count: 10, source: "program-paper" });
  return measureFlow(page.candles ?? [], at, price);
}

export function observations(state: TradingState) {
  const rows: TradeObservation[] = [];
  const open = new Map<string, TradeObservation>();
  for (const trade of state.trades) {
    const evidence = trade.evidence;
    const entry = evidence?.candidate?.entryConfirmation;
    if (trade.side === "buy") {
      if (!entry || !evidence) continue;
      const row = {
        entry: trade.price, at: evidence.observedAt, ticker: trade.ticker, name: trade.name, rank: evidence.candidate?.rank,
        baselinePct: pct(trade.price, entry.baselinePrice), flow: state.entryFlows?.[trade.id],
        samples: 0, closed: false,
      };
      rows.push(row);
      open.set(trade.ticker, row);
    } else {
      const row = open.get(trade.ticker);
      if (!row) continue;
      row.closed = true;
      row.exitPct = pct(trade.price, row.entry);
      open.delete(trade.ticker);
      applyRange(row, evidence?.excursion);
      const range = state.minuteRanges?.[trade.id];
      if (state.minuteRanges && !range && evidence?.entryAt) row.rangePending = true;
      if (range) {
        row.minuteRange = range;
        if (range.received && range.high != null && range.low != null) {
          row.peakPct = Math.max(row.peakPct ?? 0, pct(range.high, row.entry));
          row.troughPct = Math.min(row.troughPct ?? 0, pct(range.low, row.entry));
        }
      }
    }
  }
  for (const position of state.positions) {
    const row = open.get(position.ticker);
    if (row) applyRange(row, position.excursion);
  }
  return rows;
}

function applyRange(row: TradeObservation, range?: Excursion) {
  if (!range?.samples) return;
  row.samples = range.samples;
  row.peakPct = pct(range.high, row.entry);
  row.troughPct = pct(range.low, row.entry);
}
