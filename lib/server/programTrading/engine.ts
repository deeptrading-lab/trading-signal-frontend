import type { CandidateSnapshot, Position, Reason, TradingState } from "@/lib/types/programTrading/programTrading";
import type { PaperPrice } from "./tossPaper";
import { ENTRY_RULES, isEntryConfirmed } from "./entryConfirmation";
import { DEFAULT_PROGRAM_ASSETS } from "@/lib/validation/programTrading/assets";

export const CAP_PERCENT = 30;
export function allowedRank(rank?: number) {
  return Number.isSafeInteger(rank) && rank! >= 3;
}
export const RULES_VERSION = "program-v10-breadth-reentry";
export function usesEntryConfirmation(version: string | undefined) {
  return version === RULES_VERSION || version === "program-v9-rising-buy-pressure";
}
export function isVolumeBasketPolicy(version: string | undefined) {
  return usesEntryConfirmation(version) || version === "program-v8-cash-reinvestment" || version === "program-v7-afternoon-close" || version === "program-v6-volume-basket";
}
export const RULES = {
  ...ENTRY_RULES,
  entryStart: 9 * 60,
  candidateStart: 9 * 60 + 5,
  profitCloseMinute: 15 * 60,
  closeMinute: 15 * 60 + 30,
  rankingCount: 100,
  breadthMinStocks: 30,
  breadthMinRisingPercent: 40,
  comparisonCostBps: 25,
  priceFreshnessMs: 60_000,
  minVolume: 1_000_000,
  maxEntryChangePercent: 20,
  candidateIntervalMs: 10 * 60_000,
  priceIntervalMs: 5 * 60_000,
  targetPercent: 2,
  stopPercent: 1,
  sessionTargetPercent: 1,
  sessionLossPercent: 2,
} as const;

export function initialState(now = Date.now(), assets = DEFAULT_PROGRAM_ASSETS): TradingState {
  const at = new Date(now).toISOString();
  return {
    policyVersion: RULES_VERSION, version: 1, executionMode: "toss-paper",
    candidates: { status: "unavailable", rows: [], checkedAt: at, expiresAt: at },
    running: false, killed: false, tick: 0, minute: RULES.entryStart,
    cash: assets, initial: assets, equity: assets, realized: 0,
    positions: [], trades: [], quotes: [], updatedAt: at, lastError: null,
  };
}

export function startSession(state: TradingState, scanAt: number, now: number) {
  state.lifecycle ??= {
    status: "running", startedAt: new Date(now).toISOString(), finishedAt: null,
    beforeBalance: state.equity, afterBalance: null, returnPct: null,
    targetReturnPct: RULES.sessionTargetPercent, reviewDecision: "pending",
  };
  state.nextCandidateAt ??= Math.max(scanAt, now);
  state.running = true;
}

function updateEquity(state: TradingState) {
  state.equity = state.cash + state.positions.reduce((total, position) => total + position.mark * position.quantity, 0);
}

export function isEntryChangeAllowed(changePercent: number) {
  return Number.isFinite(changePercent) && changePercent > 0 && changePercent <= RULES.maxEntryChangePercent;
}

export function buyCandidates(state: TradingState, snapshot: CandidateSnapshot, now: number) {
  if (!state.running || state.missingPrice || state.lifecycle?.status !== "running"
    || (state.marketCheck && state.marketCheck.status !== "passed")
    || state.minute < RULES.candidateStart || state.minute >= RULES.profitCloseMinute) return;
  if (snapshot.phase === "baseline" && snapshot.status === "ready" && snapshot.rows.length) {
    state.entryBaseline = snapshot;
    state.candidates = snapshot;
    state.nextCandidateAt = now + RULES.entryLookbackMs;
    return;
  }
  delete state.entryBaseline;
  const excluded = new Set([...state.positions.map(position => position.ticker), ...(state.blockedTickers ?? [])]);
  const eligible = (snapshot.status === "ready" ? snapshot.rows : []).filter(candidate => {
    if (excluded.has(candidate.ticker) || !isEntryChangeAllowed(candidate.changePercent) || !isEntryConfirmed(candidate, now)) return false;
    excluded.add(candidate.ticker);
    return true;
  });
  // D 제외분은 다른 종목에 재배분하지 않는다.
  const rows = state.strategy === "D" ? eligible.filter(row => allowedRank(row.rank)) : eligible;
  state.candidates = { ...snapshot, rows, status: rows.length ? snapshot.status : snapshot.status === "ready" ? "empty" : snapshot.status };
  state.nextCandidateAt = now + RULES.candidateIntervalMs;
  if (!rows.length) return;

  const share = Math.floor(state.cash / eligible.length);
  const budget = state.strategy ? Math.min(share, Math.floor(state.lifecycle.beforeBalance * CAP_PERCENT / 100)) : share;
  for (const candidate of rows) {
    const { ticker, name, price } = candidate;
    const quantity = Math.floor(budget / price);
    if (quantity < 1) continue;
    state.cash -= quantity * price;
    state.positions.push({ excursion: { high: price, low: price, samples: 0 }, ticker, name, quantity, entry: price, mark: price, enteredAt: now, lastFreshAt: candidate.entryConfirmation!.currentAt });
    state.trades.push({
      id: `${++state.tick}-${ticker}-buy`, ticker, name, side: "buy", minute: state.minute,
      quantity, price, fee: 0, net: null, reason: "volume-rank",
      evidence: { candidate, candidateCheckedAt: snapshot.rankedAt ?? snapshot.checkedAt, rules: { ...RULES }, observedAt: now },
    });
  }
  // 신규 편입이 기존 보유분의 매도 점검 시각을 뒤로 미루지 않도록 한다.
  if (state.positions.length) state.nextPriceAt ??= now + RULES.priceIntervalMs;
  updateEquity(state);
}

function sell(state: TradingState, position: Position, price: number, reason: Reason, now: number, fee = 0, entryFee = 0) {
  const proceeds = price * position.quantity - fee;
  const net = proceeds - position.entry * position.quantity - entryFee;
  state.cash += proceeds;
  state.realized += net;
  // Only the challenger starts with an explicit session blocklist.
  if (reason === "stop") state.blockedTickers?.push(position.ticker);
  state.positions = state.positions.filter(item => item !== position);
  state.trades.push({
    id: `${++state.tick}-${position.ticker}-sell`, ticker: position.ticker, name: position.name,
    side: "sell", minute: state.minute, quantity: position.quantity, price, fee, net, reason,
    evidence: { excursion: position.excursion, entryAt: position.enteredAt, candidateCheckedAt: state.candidates.checkedAt, rules: { ...RULES }, observedAt: now },
  });
}

function recordPrice(position: Position, quote: PaperPrice) {
  const range = position.excursion;
  if (!range || quote.at <= (range.lastAt ?? position.enteredAt ?? 0)) return;
  range.high = Math.max(range.high, quote.price);
  range.low = Math.min(range.low, quote.price);
  range.lastAt = quote.at;
  range.samples++;
}

export function observePrices(state: TradingState, prices: Map<string, PaperPrice>, now: number) {
  // 계좌 전체 수익은 이번 응답에 모든 보유 종목의 유효 가격이 있을 때만 판단한다.
  const complete = state.positions.every(position => {
    const price = prices.get(position.ticker);
    return price && price.at >= (position.lastFreshAt ?? 0);
  });
  for (const position of state.positions) {
    const observation = prices.get(position.ticker);
    if (observation && observation.at >= (position.lastFreshAt ?? 0)) {
      position.mark = observation.price;
      recordPrice(position, observation);
    }
  }
  updateEquity(state);
  state.missingPrice = !complete;
  if (!complete) state.dataGap = true;
  if (complete && state.equity * 100 <= state.lifecycle!.beforeBalance * (100 - RULES.sessionLossPercent)) {
    closeSession(state, prices, "session-loss", now);
    return;
  }
  if (state.minute >= RULES.profitCloseMinute && complete && state.equity > state.lifecycle!.beforeBalance) {
    closeSession(state, prices, "afternoon-profit", now);
    return;
  }
  for (const position of state.positions) {
    const observation = prices.get(position.ticker);
    if (!observation || observation.at < (position.lastFreshAt ?? 0)) continue;
    position.mark = observation.price;
    position.lastFreshAt = observation.at;
    if (position.mark * 100 >= position.entry * (100 + RULES.targetPercent)) {
      sell(state, position, position.mark, "target", now);
    } else if (position.mark * 100 <= position.entry * (100 - RULES.stopPercent)) {
      sell(state, position, position.mark, "stop", now);
    }
  }
  updateEquity(state);
  if (state.positions.length) {
    state.nextPriceAt = now + RULES.priceIntervalMs;
    return;
  }
  delete state.nextPriceAt;
  state.nextCandidateAt = now;
  const baseline = state.lifecycle!.beforeBalance;
  if (state.cash * 100 >= baseline * (100 + RULES.sessionTargetPercent)) {
    finishSession(state, "session-target", now);
  } else if (state.cash * 100 <= baseline * (100 - RULES.sessionLossPercent)) {
    finishSession(state, "session-loss", now);
  }
}

function finishSession(state: TradingState, cause: NonNullable<NonNullable<TradingState["lifecycle"]>["stopCause"]>, now: number) {
  const lifecycle = state.lifecycle;
  if (!lifecycle) return;
  const after = state.cash;
  state.running = false;
  delete state.missingPrice;
  state.lifecycle = {
    ...lifecycle, status: "completed", stopCause: cause, finishedAt: new Date(now).toISOString(),
    afterBalance: after, returnPct: (after / lifecycle.beforeBalance - 1) * 100,
    reviewDecision: after * 100 >= lifecycle.beforeBalance * (100 + lifecycle.targetReturnPct) ? "keep" : "review",
  };
}

export function closeSession(state: TradingState, prices: Map<string, PaperPrice>, cause: "manual" | "close" | "afternoon-profit" | "session-loss", now: number) {
  for (const position of state.positions) {
    if (!isVolumeBasketPolicy(state.policyVersion)) {
      // Retire legacy positions at their historical paper valuation without entering another trade.
      const price = Math.floor((position.bidMark ?? position.mark) * (1 - .0005));
      sell(state, position, price, "timeout", now, Math.ceil(price * position.quantity * (.00015 + .002)), Math.ceil(position.entry * position.quantity * .00015));
      state.lifecycle!.forcedAt = new Date(now).toISOString();
      continue;
    }
    const observation = prices.get(position.ticker);
    const fresh = observation && observation.at >= (position.lastFreshAt ?? 0);
    if (!fresh) state.lifecycle!.forcedAt = new Date(now).toISOString();
    if (fresh) recordPrice(position, observation);
    sell(state, position, fresh ? observation.price : position.mark, fresh ? (cause === "session-loss" ? "kill" : cause) : "last-mark", now);
  }
  updateEquity(state);
  finishSession(state, cause, now);
}
