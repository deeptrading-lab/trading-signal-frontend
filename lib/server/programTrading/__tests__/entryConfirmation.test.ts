import { expect, it } from "vitest";
import type { ProgramCandidate } from "@/lib/types/programTrading/programTrading";
import { measureFlow } from "../entryFlow";
import { confirmEntry, isEntryConfirmed } from "../entryConfirmation";
import { buyCandidates, initialState, startSession } from "../engine";

const now = Date.parse("2026-11-09T09:06:00+09:00");
const candidate: ProgramCandidate = { ticker: "005930", name: "삼성전자", price: 10900, previousClose: 10000, changePercent: 9, volume: 2_000_000, sources: ["volume"] };
const baseline = { ...candidate, price: 10800, changePercent: 8 };
const tape = (selling = false) => Array.from({ length: 12 }, (_, i) => ({
  price: i === 0 ? 10890 : i === 1 ? 10880 : 10890 + i,
  volume: selling && i === 1 ? 10000 : 100,
  timestamp: new Date(now - (12 - i) * 1000).toISOString(),
}));
const confirmed = () => confirmEntry(candidate, baseline, now - 60_000, tape(), now)!;

it("+8%에서 +9%로 상승하며 추정 매수량이 매도량보다 크면 최신 체결가로 확인한다", () => {
  expect(confirmed()).toMatchObject({ price: 10901, entryConfirmation: { baselinePrice: 10800, buyVolume: 1000, sellVolume: 100, sampleCount: 11, method: "tick-rule", isApproximation: true } });
  expect(isEntryConfirmed(confirmed(), now)).toBe(true);
});

it("가격이 올라도 매도 체결량 우위이면 매수하지 않는다", () => {
  expect(confirmEntry(candidate, baseline, now - 60_000, tape(true), now)).toBeNull();
});

it.each([10901, 11000])("전일 대비 플러스여도 1분 전 가격 %i보다 상승하지 않으면 제외한다", price => {
  expect(confirmEntry(candidate, { ...baseline, price }, now - 60_000, tape(), now)).toBeNull();
});

it.each([0, 59_999, 120_001, 180_000])("1분 비교 시각의 허용 범위 밖이면 제외한다 (%i)", age => {
  expect(confirmEntry(candidate, baseline, now - age, tape(), now)).toBeNull();
});

it("오래된·미래 체결, 표본 부족, 동일가뿐인 체결, 기준가 변경을 거부한다", () => {
  const stale = tape().map(t => ({ ...t, timestamp: new Date(Date.parse(t.timestamp) - 20_000).toISOString() }));
  const future = tape().map(t => ({ ...t, timestamp: new Date(now + 1000).toISOString() }));
  for (const trades of [[], tape().slice(0, 10), stale, future, tape().map(t => ({ ...t, price: 10900 }))]) {
    expect(confirmEntry(candidate, baseline, now - 60_000, trades, now)).toBeNull();
  }
  expect(confirmEntry(candidate, { ...baseline, previousClose: 9999 }, now - 60_000, tape(), now)).toBeNull();
});

it("확인 근거 누락·매수/매도 동률·오래된 근거를 엔진에서도 재차 차단한다", () => {
  const valid = confirmed();
  for (const row of [candidate, { ...valid, entryConfirmation: { ...valid.entryConfirmation!, buyVolume: 100 } }, { ...valid, entryConfirmation: { ...valid.entryConfirmation!, currentAt: now - 15_001 } }]) {
    const state = initialState(now);
    startSession(state, now, now);
    state.minute = 546;
    buyCandidates(state, { status: "ready", rows: [row], checkedAt: new Date(now).toISOString(), expiresAt: new Date(now + 60_000).toISOString() }, now);
    expect(state.trades).toEqual([]);
  }
});

it("첫 조회는 비교용으로 보관하고 1분 후 재검토하며 확인된 후보만 예산을 배정한다", () => {
  const state = initialState(now);
  startSession(state, now, now);
  state.minute = 546;
  const snapshot = { status: "ready" as const, rows: [baseline], phase: "baseline" as const, checkedAt: new Date(now).toISOString(), expiresAt: new Date(now + 60_000).toISOString() };
  buyCandidates(state, snapshot, now);
  expect(state.trades).toEqual([]);
  expect(state.entryBaseline).toEqual(snapshot);
  expect(state.nextCandidateAt).toBe(now + 60_000);
  const row = confirmed();
  buyCandidates(state, { ...snapshot, phase: "confirmed", rows: [row, candidate] }, now);
  expect(state.trades).toHaveLength(1);
  expect(state.trades[0].evidence?.candidate?.entryConfirmation).toEqual(row.entryConfirmation);
  expect(state.entryBaseline).toBeUndefined();
});

it("같은 초의 체결은 최신순 응답을 뒤집어 공급자 순서를 보존하고 종목 전체를 버리지 않는다", () => {
  const trades = Array.from({ length: 12 }, (_, i) => ({ price: 10890 + i, volume: 100, timestamp: new Date(now - 1000).toISOString() })).reverse();
  expect(confirmEntry(candidate, baseline, now - 80_000, trades, now)).toMatchObject({ price: 10901, entryConfirmation: { buyVolume: 1100, sellVolume: 0, sampleCount: 11 } });
});

it("매수 직전의 체결가·거래량·시간을 오름차순으로 남긴다", () => {
  const ticks = confirmed().entryConfirmation?.ticks;
  expect(ticks?.[0]).toEqual({ at: now - 12000, price: 10890, volume: 100 });
  expect(ticks?.at(-1)?.price).toBe(10901);
});

it("매수 분봉을 제외하고 정해진 시각의 시가와 완성된 구간의 거래량만 사용한다", () => {
  const candles = Array.from({ length: 11 }, (_, i) => ({
    timestamp: new Date(now - (i - 1) * 60000).toISOString(), openPrice: "100", highPrice: i ? "110" : "999", volume: "5",
  }));
  expect(measureFlow(candles, now + 30000, 110)).toMatchObject({
    change3: expect.closeTo(10), change5: expect.closeTo(10), change10: expect.closeTo(10), volume5: 25, fromHigh10: 0,
  });
  candles.splice(3, 1);
  const result = measureFlow(candles, now, 110);
  expect(result.change3).toBeUndefined();
  expect(result.volume5).toBeUndefined();
  expect(result.fromHigh10).toBeUndefined();
});
