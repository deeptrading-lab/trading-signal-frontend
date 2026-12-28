import { afterEach, expect, it, vi } from "vitest";
import { fetchCandlesPage } from "@/lib/api/toss/candles";
import { collectMinuteRanges, holdingWindow } from "../minuteRange";

vi.mock("@/lib/api/toss/candles", () => ({ fetchCandlesPage: vi.fn() }));
const fetchPage = vi.mocked(fetchCandlesPage);
const base = Date.parse("2026-12-28T10:00:00+09:00");
const at = (minutes: number) => base + minutes * 60_000;
const candle = (end: number, high = 110, low = 90) => ({
  timestamp: new Date(at(end)).toISOString(), highPrice: String(high), lowPrice: String(low),
});
afterEach(() => { vi.useRealTimers(); vi.resetAllMocks(); });

it("종료 시각 기준으로 매수 전·청산 후를 제외하고 전략별 보유 시각을 분리한다", async () => {
  fetchPage.mockResolvedValue({ candles: [
    candle(6, 999, 1), candle(5), candle(4), candle(3, 120, 85), candle(2, 130, 80), candle(1, 999, 1),
  ] });
  const rows = await collectMinuteRanges("005930", [
    holdingWindow(at(0) + 1, at(5) + 999), holdingWindow(at(2), at(5)),
  ]);
  expect(fetchPage).toHaveBeenCalledExactlyOnceWith("005930", "1m", {
    before: new Date(at(5)).toISOString(), count: 4, source: "program-paper",
  });
  expect(rows).toMatchObject([
    { received: 4, expected: 4, high: 130, low: 80 },
    { received: 3, expected: 3, high: 120, low: 85 },
  ]);
});

it("완성된 분이 없으면 조회하지 않는다", async () => {
  expect(await collectMinuteRanges("005930", [holdingWindow(at(0) + 1, at(1) + 1)]))
    .toEqual([{ received: 0, expected: 0, failed: false }]);
  expect(fetchPage).not.toHaveBeenCalled();
});

it("200봉씩 구간을 분리하고 중복·비정상·누락 봉은 집계하지 않는다", async () => {
  fetchPage.mockResolvedValueOnce({ candles: [candle(201), candle(201), candle(200, 5, 10)] })
    .mockResolvedValueOnce({ candles: [candle(1, 200, 70)] });
  const [range] = await collectMinuteRanges("005930", [holdingWindow(base, at(201))]);
  expect(fetchPage.mock.calls.map(c => c[2]?.count)).toEqual([200, 1]);
  expect(range).toEqual({ received: 2, expected: 201, high: 200, low: 70, failed: false });
});

it("한 페이지가 실패해도 받은 봉은 보존한다", async () => {
  fetchPage.mockResolvedValueOnce({ candles: [candle(201)] }).mockRejectedValueOnce({ status: 500 });
  const [range] = await collectMinuteRanges("005930", [holdingWindow(base, at(201))]);
  expect(range).toMatchObject({ received: 1, expected: 201, failed: true });
});
