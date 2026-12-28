import { exitModes, type ExitExperiment, type ExitMode, type ExitResult, type Trade, type TradingState, type VirtualExit } from "@/lib/types/programTrading/programTrading";
import { RULES } from "./engine";
import { loadMinutes, type CandleCache } from "./minuteRange";
import { paperSession } from "./tossPaper";

const minute = 60_000;
const floor = (at: number) => Math.floor(at / minute) * minute;
type Holding = { buy: Trade; quantity: number; scanned: number; peak?: number };

// 보유 중 완성된 봉만 고가에 포함한다. 점검 시점에 알려진 종가로만 체결한다.
async function quote(cache: CandleCache, h: Holding, at: number, end: number, trailing: boolean) {
  const ticker = h.buy.ticker;
  const stamp = floor(at);
  const entry = h.buy.evidence!.observedAt;
  if (stamp <= entry) return;
  const first = trailing ? Math.min(h.scanned + minute, stamp) : stamp;
  let bars = cache.get(ticker);
  for (let cursor = first; cursor <= stamp; cursor += minute) {
    if (!bars?.has(cursor)) {
      // 기존 청산까지는 수집된 봉을 재사용한다. 연장분은 필요한 종목만 최대 200분씩 읽는다.
      const until = Math.min(floor(end), cursor + 199 * minute);
      bars = (await loadMinutes(cache, ticker, cursor - minute, until)).bars;
    }
    const bar = bars.get(cursor);
    if (!bar) return;
    if (trailing && cursor > h.scanned) {
      if (bar.high * 100 >= h.buy.price * (100 + RULES.targetPercent)) {
        h.peak = Math.max(h.peak ?? 0, bar.high);
      }
      h.scanned = cursor;
    }
  }
  return bars?.get(stamp)?.close;
}

export async function replayExits(track: TradingState, mode: ExitMode, end: number, cache: CandleCache): Promise<ExitResult | undefined> {
  const buys = track.trades.filter(t => t.side === "buy");
  const base = track.lifecycle!.beforeBalance;
  const interval = mode === "fixed1" ? minute : RULES.priceIntervalMs;
  const afternoon = paperSession(end).openAt + (RULES.profitCloseMinute - RULES.entryStart) * minute;
  const holdings = new Map<string, Holding>();
  const blocked = new Set<string>();
  const exits: VirtualExit[] = [];
  let cash = base, next = 0, due = Infinity;
  function sell(h: Holding, price: number, at: number, reason: VirtualExit["reason"]) {
    const { buy, quantity, peak } = h;
    const proceeds = quantity * price;
    const adjustedNet = proceeds - quantity * buy.price - Math.ceil(proceeds * RULES.comparisonCostBps / 10_000);
    cash += proceeds;
    exits.push({ buyId: buy.id, ticker: buy.ticker, at, price, quantity, adjustedNet, reason, peak });
    holdings.delete(buy.ticker);
    if (reason === "stop" && track.blockedTickers) blocked.add(buy.ticker);
  }
  while (next < buys.length || holdings.size) {
    const entryAt = buys[next]?.evidence?.observedAt ?? Infinity;
    const at = Math.min(entryAt, due, end);
    if (holdings.size && (at === due || at === end)) {
      const prices = new Map<Holding, number>();
      let equity = cash;
      for (const h of holdings.values()) {
        const price = await quote(cache, h, at, end, mode === "trailing");
        if (price == null) {
          // 직전 점검 후 새로 산 종목에 아직 마감한 종가가 없으면 다음 점검을 기다린다.
          if (at !== end && floor(at) <= h.buy.evidence!.observedAt) continue;
          return;
        }
        prices.set(h, price);
        equity += price * h.quantity;
      }
      const all = prices.size === holdings.size;
      const loss = all && equity * 100 <= base * (100 - RULES.sessionLossPercent);
      const profit = all && at >= afternoon && equity > base;
      if (loss || profit || at === end) {
        for (const [h, p] of prices) sell(h, p, at, loss ? "session-loss" : profit ? "afternoon-profit" : "boundary");
        break;
      }
      for (const [h, p] of prices) {
        if (p * 100 <= h.buy.price * (100 - RULES.stopPercent)) sell(h, p, at, "stop");
        else if (mode === "trailing") {
          if (h.peak && p * 100 <= h.peak * 99) sell(h, p, at, "trail");
        } else if (p * 100 >= h.buy.price * (100 + RULES.targetPercent)) sell(h, p, at, "target");
      }
      due = holdings.size ? at + interval : Infinity;
      if (!holdings.size && (cash * 100 >= base * (100 + RULES.sessionTargetPercent)
        || cash * 100 <= base * (100 - RULES.sessionLossPercent) || (at >= afternoon && cash > base))) break;
    }
    if (at === end) break;
    if (at === entryAt) {
      const buy = buys[next++];
      if (holdings.has(buy.ticker) || blocked.has(buy.ticker)) continue;
      const quantity = Math.min(buy.quantity, Math.floor(cash / buy.price));
      if (!quantity) continue;
      cash -= quantity * buy.price;
      holdings.set(buy.ticker, { buy, quantity, scanned: Math.ceil(at / minute) * minute });
      due = Math.min(due, at + interval);
    }
  }
  const adjustedNet = exits.reduce((sum, e) => sum + e.adjustedNet, 0);
  return { adjustedNet, adjustedPct: adjustedNet / base * 100, count: exits.length, exits,
    wins: exits.filter(e => e.adjustedNet > 0).length, skipped: buys.length - exits.length };
}

export async function evaluateExits(track: TradingState, end: number, cache: CandleCache): Promise<ExitExperiment> {
  if (!track.trades.length) return { status: "empty" };
  // 마감 응답이 15:30을 조금 넘더라도 봉은 마감 시각까지만 사용한다.
  if (!Number.isFinite(end) || track.trades.some(t => t.reason === "last-mark"
    || (t.side === "buy" && (!t.evidence?.observedAt || t.evidence.observedAt >= end
      || end - t.evidence.observedAt > 24 * 60 * minute)))) return { status: "missing" };
  const results = {} as Record<ExitMode, ExitResult>;
  for (const mode of exitModes) {
    const result = await replayExits(track, mode, end, cache);
    if (!result) return { status: "missing" };
    results[mode] = result;
  }
  return { status: "ready", end, results };
}
