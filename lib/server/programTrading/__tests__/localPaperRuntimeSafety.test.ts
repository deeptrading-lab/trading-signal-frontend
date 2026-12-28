import { readFile } from "node:fs/promises";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { nextPaperMarketRequestAt } from "@/lib/api/toss/paperMarketLimit";
import type { Position } from "@/lib/types/programTrading/programTrading";
import { initialState, startSession } from "../engine";
import { getLocalPaperRuntime } from "../localPaperRuntime";
import { emptyPaperCandidates, fetchPaperCandidates, fetchPaperPrices } from "../tossPaper";

vi.mock("@/lib/api/toss/candles", () => ({ fetchCandlesPage: vi.fn(async () => ({})) }));
vi.mock("node:fs/promises", () => ({
  mkdir: vi.fn(), readdir: vi.fn(async () => []), readFile: vi.fn(),
  appendFile: vi.fn(), rename: vi.fn(), writeFile: vi.fn(),
}));
vi.mock("../tossPaper", async importOriginal => ({
  ...await importOriginal<typeof import("../tossPaper")>(),
  requireTossPaperConfig: vi.fn(),
  fetchPaperCandidates: vi.fn(),
  fetchPaperPrices: vi.fn(),
}));
vi.mock("@/lib/api/toss/paperMarketLimit", () => ({
  nextPaperMarketRequestAt: vi.fn(() => 0), PAPER_MARKET_INTERVAL_MS: 60_000,
}));

const date = "2026-11-09";
const clock = (time: string) => Date.parse(`${date}T${time}+09:00`);
const candidates = () => ({
  ...emptyPaperCandidates(), breadth: { total: 50, rising: 25 }, rankedAt: new Date().toISOString(), status: "ready" as const,
  rows: [{ entryConfirmation: { baselineAt: Date.now() - 60_000, baselinePrice: 99_000, currentAt: Date.now(), currentPrice: 100_000, buyVolume: 200, sellVolume: 100, sampleCount: 10, method: "tick-rule" as const, isApproximation: true as const }, ticker: "005930", name: "삼성전자", price: 100_000, rank: 1, volume: 1_000_000, changePercent: 1, previousClose: 99_000, sources: ["volume" as const] }],
});

function restorePortfolio(priceTime = "10:05:00", candidateTime = "10:00:00", cash = 1_000_000) {
  const state = initialState(clock("09:05:00"), cash + 300_000);
  state.cash = cash;
  state.positions = ["005930", "000660", "035720"].map(ticker => ({
    ticker, quantity: 1, entry: 100_000, mark: 100_000, lastFreshAt: clock("09:05:00"),
  }));
  startSession(state, clock("09:05:00"), clock("09:05:00"));
  state.nextPriceAt = clock(priceTime);
  state.nextCandidateAt = clock(candidateTime);
  vi.mocked(readFile).mockResolvedValueOnce(JSON.stringify(state));
  return state;
}

function newCandidates() {
  return { ...candidates(), rows: ["005930", "000660", "035720", "068270", "051910"].map((ticker, index) => ({
    ...candidates().rows[0], ticker, name: ticker, rank: index + 1,
  })) };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(clock("09:00:00"));
  vi.stubEnv("PROGRAM_PAPER_RESULT_SYNC", undefined);
  vi.mocked(readFile).mockRejectedValue(Object.assign(new Error("missing"), { code: "ENOENT" }));
  vi.mocked(fetchPaperCandidates).mockImplementation(async () => candidates());
  vi.mocked(fetchPaperPrices).mockResolvedValue(new Map());
});

afterEach(() => {
  Reflect.deleteProperty(globalThis, "localTossPaperRuntime");
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.resetAllMocks();
});

it("waits until 09:05, buys and then reads all holdings every five minutes", async () => {
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(299_999);
  expect(fetchPaperCandidates).not.toHaveBeenCalled();
  expect(fetchPaperPrices).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
  expect((await runtime.snapshot()).positions).toHaveLength(1);
  await vi.advanceTimersByTimeAsync(299_999);
  expect(fetchPaperPrices).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect(fetchPaperPrices).toHaveBeenCalledExactlyOnceWith(["005930"], expect.any(AbortSignal));
  await vi.advanceTimersByTimeAsync(300_000);
  expect(fetchPaperPrices).toHaveBeenCalledTimes(2);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
});

it("시작 시 랭킹 조회가 실패하면 자동 재시도 없이 멈추고 수동 재시작을 허용한다", async () => {
  vi.setSystemTime(clock("10:13:00"));
  vi.mocked(fetchPaperCandidates).mockRejectedValueOnce(Object.assign(new Error("rate limit"), { status: 429 }));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(599_999);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
  expect((await runtime.snapshot()).positions).toHaveLength(0);
  await vi.advanceTimersByTimeAsync(1);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
  expect(await runtime.snapshot()).toMatchObject({ running: false, marketCheck: { status: "unavailable" } });
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(1);
  expect((await runtime.snapshot()).positions).toHaveLength(1);
});

it("보유 3종목이 남아 있어도 잔여 현금으로 신규 종목을 매수하고 기존 매도 점검을 유지한다", async () => {
  vi.setSystemTime(clock("10:00:00"));
  restorePortfolio();
  vi.mocked(fetchPaperCandidates).mockImplementation(async () => newCandidates());
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(0);
  expect((await runtime.snapshot()).positions.map((p: Position) => [p.ticker, p.quantity])).toEqual([
    ["005930", 1], ["000660", 1], ["035720", 1], ["068270", 5], ["051910", 5],
  ]);
  expect((await runtime.snapshot()).cash).toBe(0);
  await vi.advanceTimersByTimeAsync(300_000);
  expect(fetchPaperPrices).toHaveBeenCalledExactlyOnceWith(["005930", "000660", "035720", "068270", "051910"], expect.any(AbortSignal));
  await vi.advanceTimersByTimeAsync(300_000);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
});

it("매수·매도 점검이 겹치면 매도부터 처리하고 공통 호출 간격 후 확정 현금으로 매수한다", async () => {
  vi.setSystemTime(clock("10:05:00"));
  restorePortfolio("10:05:00", "10:05:00", 0);
  vi.mocked(fetchPaperPrices).mockImplementationOnce(async () => {
    vi.mocked(nextPaperMarketRequestAt).mockReturnValue(Date.now() + 60_000);
    return new Map([
      ["005930", { price: 102_000, at: Date.now() }],
      ["000660", { price: 100_000, at: Date.now() }],
      ["035720", { price: 100_000, at: Date.now() }],
    ]);
  });
  vi.mocked(fetchPaperCandidates).mockImplementation(async () => ({ ...candidates(), rows: [{ ...candidates().rows[0], ticker: "068270", price: 10_000, entryConfirmation: { ...candidates().rows[0].entryConfirmation, baselinePrice: 9900, currentPrice: 10_000 } }] }));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(0);
  expect(fetchPaperPrices).toHaveBeenCalledTimes(1);
  expect(fetchPaperCandidates).not.toHaveBeenCalled();
  expect((await runtime.snapshot()).cash).toBe(102_000);
  await vi.advanceTimersByTimeAsync(59_999);
  expect(fetchPaperCandidates).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect((await runtime.snapshot()).positions.map((p: Position) => [p.ticker, p.quantity])).toEqual([["000660", 1], ["035720", 1], ["068270", 10]]);
  expect((await runtime.snapshot()).cash).toBe(2_000);
  expect((await runtime.snapshot()).nextPriceAt).toBe(clock("10:10:00"));
});

it("다음 매도 점검이 가까우면 후보 조회를 대기해 매도용 호출 슬롯을 남긴다", async () => {
  vi.setSystemTime(clock("10:00:00"));
  restorePortfolio("10:01:00");
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(59_999);
  expect(fetchPaperCandidates).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect(fetchPaperPrices).toHaveBeenCalledTimes(1);
});

it("보유 중 후보 조회가 실패해도 보유분을 유지하고 5분 매도 점검을 계속한다", async () => {
  vi.setSystemTime(clock("10:00:00"));
  restorePortfolio();
  vi.mocked(fetchPaperCandidates).mockRejectedValueOnce(new Error("unavailable"));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(0);
  expect((await runtime.snapshot()).positions).toHaveLength(3);
  expect((await runtime.snapshot()).cash).toBe(1_000_000);
  expect((await runtime.snapshot()).nextCandidateAt).toBe(clock("10:10:00"));
  await vi.advanceTimersByTimeAsync(300_000);
  expect(fetchPaperPrices).toHaveBeenCalledTimes(1);
});

it.each(["pause", "15:00"])("보유 중 추가 매수 응답이 %s 이후 도착하면 매수하지 않는다", async boundary => {
  vi.setSystemTime(clock(boundary === "pause" ? "10:00:00" : "14:59:59"));
  restorePortfolio(boundary === "pause" ? "10:05:00" : "15:04:00", boundary === "pause" ? "10:00:00" : "14:59:59");
  let resolve!: (response: ReturnType<typeof newCandidates>) => void;
  vi.mocked(fetchPaperCandidates).mockImplementationOnce(() => new Promise(r => { resolve = r; }));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(0);
  if (boundary === "pause") await runtime.run("pause");
  else await vi.advanceTimersByTimeAsync(1000);
  resolve(newCandidates());
  await vi.advanceTimersByTimeAsync(1000);
  expect((await runtime.snapshot()).positions).toHaveLength(3);
  expect((await runtime.snapshot()).trades).toEqual([]);
  expect((await runtime.snapshot()).cash).toBe(1_000_000);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
});

it("잔여 현금이 유지되면 보유 중에도 10분 주기로 신규 후보를 다시 확인한다", async () => {
  vi.setSystemTime(clock("10:00:00"));
  restorePortfolio();
  vi.mocked(fetchPaperPrices).mockImplementation(async tickers =>
    new Map(tickers.map(ticker => [ticker, { price: 100_000, at: Date.now() }])));
  vi.mocked(fetchPaperCandidates).mockImplementation(async () => ({ ...candidates(), rows: [{ ...candidates().rows[0], ticker: "068270", price: 2_000_000 }] }));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(599_999);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1001);
  expect(fetchPaperPrices).toHaveBeenCalledTimes(2);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(2);
  expect((await runtime.snapshot()).positions).toHaveLength(3);
  expect((await runtime.snapshot()).cash).toBe(1_000_000);
});

it("does not buy after pause when a ranking returns late", async () => {
  vi.setSystemTime(clock("10:13:00"));
  let resolve!: (response: ReturnType<typeof candidates>) => void;
  vi.mocked(fetchPaperCandidates).mockImplementationOnce(() => new Promise(r => { resolve = r; }));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(1);
  await runtime.run("pause");
  resolve(candidates());
  await vi.advanceTimersByTimeAsync(1000);
  expect((await runtime.snapshot()).trades).toEqual([]);
  expect(vi.mocked(fetchPaperCandidates).mock.calls[0][0].aborted).toBe(true);
});

it("closes at 15:30 even if the final price request never returns", async () => {
  vi.setSystemTime(clock("14:57:00"));
  vi.mocked(fetchPaperPrices).mockImplementation(() => new Promise(() => undefined));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(1_980_000);
  expect(fetchPaperPrices).toHaveBeenCalled();
  expect((await runtime.snapshot()).lifecycle?.status).toBe("stopping");
  await vi.advanceTimersByTimeAsync(5000);
  expect(await runtime.snapshot()).toMatchObject({
    running: false, positions: [],
    trades: [{ side: "buy" }, { side: "sell", price: 100_000, reason: "last-mark" }],
    lifecycle: { status: "completed", stopCause: "close" },
  });
});

it("blocks a weekend start and leaves browser snapshots free of market requests", async () => {
  vi.setSystemTime(Date.parse("2026-11-08T09:10:00+09:00"));
  const runtime = await getLocalPaperRuntime();
  expect(await runtime.run("start")).toHaveProperty("error");
  await runtime.snapshot();
  expect(fetchPaperCandidates).not.toHaveBeenCalled();
  expect(fetchPaperPrices).not.toHaveBeenCalled();
});

it("settles at the stored mark at close when the shared limit blocks a new request", async () => {
  vi.setSystemTime(clock("14:57:00"));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(1);
  vi.mocked(nextPaperMarketRequestAt).mockReturnValue(clock("15:31:00"));
  vi.setSystemTime(clock("15:29:59"));
  await vi.advanceTimersByTimeAsync(2000);
  expect(fetchPaperPrices).not.toHaveBeenCalled();
  expect((await runtime.snapshot()).trades.at(-1)?.reason).toBe("last-mark");
});

it("closes all holdings on positive total return after 15:00 and records the reason", async () => {
  vi.setSystemTime(clock("14:59:00"));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(1);
  vi.mocked(fetchPaperPrices).mockImplementation(async () => new Map([["005930", { price: 100_100, at: Date.now() }]]));
  await vi.advanceTimersByTimeAsync(300_000);
  expect(await runtime.snapshot()).toMatchObject({
    positions: [], running: false,
    lifecycle: { status: "completed", stopCause: "afternoon-profit" },
  });
  expect((await runtime.snapshot()).trades.at(-1)?.reason).toBe("afternoon-profit");
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
});

it("discards a candidate response crossing 15:00 and does not enter again", async () => {
  vi.setSystemTime(clock("14:59:59"));
  let resolve!: (response: ReturnType<typeof candidates>) => void;
  vi.mocked(fetchPaperCandidates).mockImplementationOnce(() => new Promise(r => { resolve = r; }));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(1000);
  resolve(candidates());
  await vi.advanceTimersByTimeAsync(1000);
  expect((await runtime.snapshot()).trades).toEqual([]);
  expect(await runtime.run("start")).toHaveProperty("error");
});

it("settles paused holdings at 15:30 even at a loss", async () => {
  vi.setSystemTime(clock("14:59:00"));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(1);
  await runtime.run("pause");
  vi.mocked(fetchPaperPrices).mockImplementation(async () => new Map([["005930", { price: 99_500, at: Date.now() }]]));
  vi.setSystemTime(clock("15:29:59"));
  await vi.advanceTimersByTimeAsync(2000);
  expect(await runtime.snapshot()).toMatchObject({
    positions: [], running: false, lifecycle: { status: "completed", stopCause: "close" },
  });
  expect((await runtime.snapshot()).trades.at(-1)).toMatchObject({ price: 99_500, reason: "close" });
});

it("keeps an older session from entering under the new rules", async () => {
  vi.setSystemTime(clock("10:00:00"));
  vi.mocked(readFile).mockResolvedValueOnce(JSON.stringify({
    ...initialState(), policyVersion: "program-v5-short-exposure",
    lifecycle: { status: "running", startedAt: new Date().toISOString(), beforeBalance: 10_000_000, targetReturnPct: 1 },
  }));
  const runtime = await getLocalPaperRuntime();
  expect(await runtime.run("start")).toHaveProperty("error");
  expect(fetchPaperCandidates).not.toHaveBeenCalled();
});

it("waits for the common dispatch slot before scanning again after the last position sells", async () => {
  vi.setSystemTime(clock("10:00:00"));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(0);
  vi.mocked(fetchPaperPrices).mockImplementationOnce(async () => {
    vi.mocked(nextPaperMarketRequestAt).mockReturnValue(Date.now() + 60_000);
    return new Map([["005930", { price: 99_000, at: Date.now() }]]);
  });
  await vi.advanceTimersByTimeAsync(300_000);
  expect((await runtime.snapshot()).positions).toHaveLength(0);
  await vi.advanceTimersByTimeAsync(59_999);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(2);
});

it("첫 랭킹은 저장만 하고 1분 뒤 비교 기준을 전달해 확인된 후보만 매수한다", async () => {
  vi.setSystemTime(clock("09:05:00"));
  const baseline = { ...candidates(), phase: "baseline" as const, rankedAt: new Date().toISOString() };
  vi.mocked(fetchPaperCandidates).mockResolvedValueOnce(baseline).mockImplementation(async () => ({ ...candidates(), phase: "confirmed" }));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(0);
  expect((await runtime.snapshot()).positions).toEqual([]);
  expect((await runtime.snapshot()).nextCandidateAt).toBe(clock("09:06:00"));
  await vi.advanceTimersByTimeAsync(59_999);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1);
  expect(fetchPaperCandidates).toHaveBeenLastCalledWith(expect.any(AbortSignal), baseline, new Set(), false);
  expect((await runtime.snapshot()).positions).toHaveLength(1);
  expect((await runtime.snapshot()).entryBaseline).toBeUndefined();
});

it("약세이면 매수 없이 한 문장으로 당일 중지하고 다음 날 해제한다", async () => {
  vi.setSystemTime(clock("10:00:00"));
  vi.mocked(fetchPaperCandidates).mockImplementationOnce(async () => ({
    ...candidates(), breadth: { total: 50, rising: 19 },
  }));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(601_000);
  const stopped = await runtime.snapshot();
  expect(stopped).toMatchObject({ running: false, trades: [], positions: [], marketCheck: { status: "weak" } });
  expect(stopped.lifecycle).toBeUndefined();
  expect(stopped.challenger).toBeUndefined();
  expect(stopped.startBlockReason).toMatch(/^거래량 상위 주식 50개 중 19개만 올라 오늘은 자동매매를 쉬는 게 좋겠습니다\.$/);
  expect(await runtime.run("start")).toHaveProperty("error", stopped.startBlockReason);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
  expect(fetchPaperPrices).not.toHaveBeenCalled();
  vi.setSystemTime(clock("10:00:00") + 86_400_000);
  expect((await runtime.snapshot()).startBlockReason).toBeUndefined();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(1);
  expect((await runtime.snapshot()).marketCheck?.status).toBe("passed");
});

it("공통 시세로 손절한 뒤 A만 재진입하고 먼저 끝나도 B 종료까지 세션을 잠근다", async () => {
  vi.setSystemTime(clock("10:00:00"));
  const runtime = await getLocalPaperRuntime();
  vi.mocked(fetchPaperPrices)
    .mockImplementationOnce(async () => new Map([["005930", { price: 99_000, at: Date.now() }]]))
    .mockImplementationOnce(async () => new Map([["005930", { price: 97_000, at: Date.now() }]]));
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(1);
  const start = await runtime.snapshot();
  expect(start.positions).toEqual(start.challenger?.positions);
  expect(start.positions).toHaveLength(1);
  await vi.advanceTimersByTimeAsync(301_000);
  const again = await runtime.snapshot();
  expect(fetchPaperPrices).toHaveBeenCalledExactlyOnceWith(["005930"], expect.any(AbortSignal));
  expect(again.positions).toHaveLength(1);
  expect(again.challenger).toMatchObject({ positions: [], blockedTickers: ["005930"], cash: 9_900_000 });
  expect(again.comparison?.a.losses).toBe(1);
  await vi.advanceTimersByTimeAsync(301_000);
  const split = await runtime.snapshot();
  expect(split.lifecycle?.stopCause).toBe("session-loss");
  expect(split.challenger?.running).toBe(true);
  expect(await runtime.run("new-session")).toHaveProperty("error");
  expect(await runtime.withIdleForImprovement()).toBe(false);
  await runtime.run("flatten");
  await vi.advanceTimersByTimeAsync(1);
  const end = await runtime.snapshot();
  expect(end.lifecycle?.stopCause).toBe("session-loss");
  expect(end.challenger?.lifecycle?.stopCause).toBe("manual");
  expect(end.comparison).toMatchObject({ a: { losses: 2 }, b: { losses: 1 }, exclusion: "manual" });
  expect(await runtime.run("new-session")).not.toHaveProperty("error");
  expect((await runtime.snapshot()).challenger).toBeUndefined();
});

it("재시작 시 차단된 장세를 보존하고 자료가 부족한 상태에서는 체결하지 않는다", async () => {
  vi.setSystemTime(clock("10:00:00"));
  vi.mocked(readFile).mockResolvedValueOnce(JSON.stringify({
    ...initialState(), marketCheck: { date, status: "weak", message: "약세" },
  }));
  const runtime = await getLocalPaperRuntime();
  expect(await runtime.run("start")).toMatchObject({ error: "약세" });
  expect(fetchPaperCandidates).not.toHaveBeenCalled();
});

it("일부 보유 시세가 누락되면 잔여 현금을 보존하고 시세 복구 시에만 매수를 재개한다", async () => {
  vi.setSystemTime(clock("10:05:00"));
  restorePortfolio("10:05:00", "10:05:00");
  vi.mocked(fetchPaperPrices).mockResolvedValueOnce(new Map([["005930", { price: 102_000, at: Date.now() }]]))
    .mockImplementation(async tickers => new Map(tickers.map(ticker => [ticker, { price: 100_000, at: Date.now() }])));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(299_999);
  expect(await runtime.snapshot()).toMatchObject({ cash: 1_102_000, missingPrice: true, dataGap: true, gaps: [{ reason: "prices", tickers: ["000660", "035720"] }] });
  expect(fetchPaperCandidates).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1_001);
  expect(fetchPaperCandidates).toHaveBeenCalledTimes(1);
  expect((await runtime.snapshot()).missingPrice).toBe(false);
});

it("장세 확인이 공통 조회 제한으로 계속 밀리면 대기만 하지 않고 중지한다", async () => {
  vi.setSystemTime(clock("10:00:00"));
  vi.mocked(nextPaperMarketRequestAt).mockReturnValue(clock("11:00:00"));
  const runtime = await getLocalPaperRuntime();
  await runtime.run("start");
  await vi.advanceTimersByTimeAsync(66_000);
  expect(await runtime.snapshot()).toMatchObject({ running: false, marketCheck: { status: "unavailable" } });
  expect(fetchPaperCandidates).not.toHaveBeenCalled();
});
