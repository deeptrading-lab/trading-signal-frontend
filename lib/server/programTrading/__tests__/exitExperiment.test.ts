import { expect, it, vi } from "vitest";
import { fetchCandlesPage } from "@/lib/api/toss/candles";
import type { PaperComparison, Trade, TradingState } from "@/lib/types/programTrading/programTrading";
import { evaluateExits, replayExits } from "../exitExperiment";
import { collectMinuteRanges, type CandleCache } from "../minuteRange";
import { initialState, startSession } from "../engine";
import { summarizeExits } from "../comparison";

vi.mock("@/lib/api/toss/candles", () => ({ fetchCandlesPage: vi.fn() }));
const base = Date.parse("2026-12-28T10:00:00+09:00");
const at = (i: number) => base + i * 60_000;
const buy = (i: number): Trade => ({
  id: "buy" + i, minute: 600 + i, ticker: "005930", side: "buy", reason: "volume-rank", quantity: 10,
  price: 10000, fee: 0, net: null, evidence: { observedAt: at(i), candidateCheckedAt: "", rules: {} },
});
function track(): TradingState {
  const state = initialState(base, 1_000_000);
  startSession(state, base, base);
  state.trades.push(buy(0));
  return state;
}
function tape(prices: number[], highs: Record<number, number> = {}): CandleCache {
  return new Map([["005930", new Map(prices.map((close, i) =>
    [at(i + 1), { close, low: close, high: highs[i + 1] ?? close }]))]]);
}

it("분봉 한 번으로 네 전략 모두를 계산하고 원장·현금·보유를 그대로 유지한다", async () => {
  const cache: CandleCache = new Map();
  const candles = [10000, 10200, 10400, 10300, 10296].map((p, i) => ({
    timestamp: new Date(at(i + 1)).toISOString(), closePrice: String(p), highPrice: String(p), lowPrice: String(p),
  }));
  vi.mocked(fetchCandlesPage).mockResolvedValueOnce({ candles });
  await collectMinuteRanges("005930", [{ start: base, end: at(5) }], cache);
  for (let i = 0; i < 4; i++) {
    const state = track();
    const copy = structuredClone(state);
    const result = await evaluateExits(state, at(10), cache);
    expect(state).toEqual(copy);
    expect(result).toMatchObject({ status: "ready", results: {
      fixed5: { exits: [{ reason: "target", at: at(5), price: 10296 }] },
      fixed1: { adjustedNet: 1745, exits: [{ at: at(2), price: 10200 }] },
      trailing: { exits: [{ reason: "trail", at: at(5), price: 10296, peak: 10400 }] },
    } });
  }
  expect(fetchCandlesPage).toHaveBeenCalledTimes(1);
});

it("1분 고가로 추적 시작 후 기존 익절 이후의 연장 구간만 추가 조회한다", async () => {
  const cache = tape([10000, 10000, 10000, 10000, 10200], { 2: 10250 });
  vi.mocked(fetchCandlesPage).mockResolvedValueOnce({
    candles: [10300, 10400, 10500, 10500, 10390].map((p, i) => ({
      timestamp: new Date(at(i + 6)).toISOString(), closePrice: String(p), highPrice: String(p), lowPrice: String(p),
    })),
  });
  const state = track();
  state.trades.push(buy(6));
  const result = await replayExits(state, "trailing", at(15), cache);
  expect(result).toMatchObject({ skipped: 1, exits: [{ reason: "trail", peak: 10500, price: 10390, at: at(10) }] });
  expect(fetchCandlesPage).toHaveBeenCalledExactlyOnceWith("005930", "1m", {
    before: new Date(at(15)).toISOString(), count: 10, source: "program-paper",
  });
});

it("매수 전에 걸친 분의 고가와 점검 이후의 고가는 추적에 넣지 않는다", async () => {
  const state = track();
  state.trades[0].evidence!.observedAt += 1000;
  const result = await replayExits(state, "trailing", at(7), tape(Array(7).fill(10000), { 1: 10900, 6: 10300 }));
  expect(result?.exits[0]).toMatchObject({ reason: "boundary", at: at(7) });
});

it("손절 재진입 제한과 계좌 손실 우선순위를 가상 계좌에만 적용한다", async () => {
  const state = track();
  state.trades.push(buy(2));
  state.blockedTickers = ["005930"];
  const result = await replayExits(state, "fixed1", at(5), tape([9900]));
  expect(result).toMatchObject({ skipped: 1, exits: [{ reason: "stop" }] });
  state.trades[0].quantity = 100;
  expect((await replayExits(state, "fixed1", at(5), tape([9800])))?.exits[0].reason).toBe("session-loss");
});

it("한 방식이라도 시세가 비면 0%로 채우지 않고 공통 집계에서 제외한다", async () => {
  const cache = tape(Array(5).fill(10100));
  cache.get("005930")!.set(at(3), null);
  const missing = await evaluateExits(track(), at(5), cache);
  expect(missing.status).toBe("missing");
  const ready = await evaluateExits(track(), at(5), tape(Array(5).fill(10100)));
  const rows = [missing, ready, ready].map(exitExperiment => ({ a: { exitExperiment } })) as PaperComparison[];
  const summary = summarizeExits(rows, "a");
  expect(summary?.sessions).toBe(2);
  expect(summary?.results.fixed1.adjustedPct).toBeCloseTo((1.000747 ** 2 - 1) * 100, 6);
  expect(fetchCandlesPage).not.toHaveBeenCalled();
});

it("마감 응답이 늦어도 경계 이후 시세를 읽지 않고 마감 종가로 정산한다", async () => {
  const state = track();
  state.trades.push({ ...buy(5), side: "sell", reason: "close", evidence: {
    ...buy(5).evidence!, observedAt: at(5) + 3500,
  } });
  const result = await evaluateExits(state, at(5), tape([10000, 10000, 10000, 10000, 10050, 12000]));
  expect(result).toMatchObject({ status: "ready", results: {
    trailing: { exits: [{ price: 10050, reason: "boundary" }] },
  } });
  expect(fetchCandlesPage).not.toHaveBeenCalled();
});
