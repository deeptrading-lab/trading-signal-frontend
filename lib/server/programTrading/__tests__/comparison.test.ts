import { expect, it } from "vitest";
import type { PaperComparison } from "@/lib/types/programTrading/programTrading";
import { assessMarket, recentComparison, weeklyComparisons } from "../comparison";
import { emptyPaperCandidates } from "../tossPaper";

const date = "2026-12-14";
const now = Date.parse(date + "T09:10:00+09:00");

it.each([
  [30, 12, 60_000, "passed"], [30, 11, 0, "weak"], [29, 29, 0, "unavailable"],
  [30, 12, 60_001, "unavailable"], [30, 12, -1, "unavailable"], [30, 31, 0, "unavailable"],
] as const)("장세 표본 %i개 중 상승 %i개, 시차 %i", (total, rising, age, status) => {
  const snapshot = { ...emptyPaperCandidates(now, "empty"), breadth: { total, rising }, rankedAt: new Date(now - age).toISOString() };
  expect(assessMarket(snapshot, date, now).status).toBe(status);
});

function pair(day: number, a = 0.5, b = 1): PaperComparison {
  const startedAt = new Date(now + day * 86_400_000).toISOString();
  const track = (adjustedPct: number) => ({
    adjustedPct, returnPct: adjustedPct + 0.25, wins: 3, draws: 0, losses: 1, finishedAt: startedAt,
  });
  return { version: "test", costBps: 25, startedAt, a: track(a), b: track(b) };
}
const week = [0, 1, 2, 3, 4].map(day => pair(day));

it("거래일·전략 버전·비용·주차를 분리하며 무효 세션은 제외한다", () => {
  const records: PaperComparison[] = [
    ...week, pair(7), { ...pair(2), version: "new" }, { ...pair(2), costBps: 50 },
    { ...pair(0, 99, -99), exclusion: "forced" }, { ...pair(1), exclusion: "manual" },
  ];
  const weeks = weeklyComparisons(records.reverse());
  expect(weeks).toHaveLength(4);
  expect(weeks[0].start).toBe("2026-12-21");
  const result = weeks.find(w => w.days === 5)!;
  expect(result).toMatchObject({ start: date, excluded: 2, candidate: "B", b: { leads: 5, wins: 15, losses: 5 } });
  expect(result.b.adjustedPct).toBeCloseTo((1.01 ** 5 - 1) * 100);
});

it("한 날짜의 여러 세션과 양쪽 손실·낙폭 악화·소표본은 승자를 확정하지 않는다", () => {
  const sameDay = week.map((item, i) => ({ ...item, startedAt: new Date(now + i * 60_000).toISOString() }));
  expect(weeklyComparisons(sameDay)[0]).toMatchObject({ days: 1, candidate: null });
  expect(weeklyComparisons(week.map((_, i) => pair(i, -1, -0.5)))[0].candidate).toBeNull();
  const risk = weeklyComparisons([...week.slice(0, 4), pair(4, 0.5, -1)])[0];
  expect(risk.b.drawdown).toBeCloseTo(1);
  expect(risk.candidate).toBeNull();
  expect(weeklyComparisons(week.map(row => ({ ...row, b: { ...row.b, wins: 1 } })))[0].candidate).toBeNull();
});

it("관망일이 있으면 주 경계를 넘어 같은 버전의 최근 유효 5일을 비교한다", () => {
  expect(recentComparison(week)).toBeUndefined();
  const skipped: PaperComparison = { ...pair(2), exclusion: "gap" };
  const records = [pair(0), pair(1), skipped, pair(3), pair(4), pair(7)];
  expect(recentComparison(records)).toMatchObject({ start: date, days: 5, excluded: 1, candidate: "B" });
  expect(recentComparison([...records, { ...pair(8), version: "new" }])).toBeUndefined();
});

it("하루의 큰 이익을 빼면 순위가 뒤집히는 후보는 보류한다", () => {
  const result = weeklyComparisons([pair(0, 1, 9), pair(1, 1, 1.1), pair(2, 1, 1.1), pair(3, 1, 0.1), pair(4, 1, 0.1)])[0];
  expect(result.b.adjustedPct).toBeGreaterThan(result.a.adjustedPct);
  expect(result).toMatchObject({ candidate: null, sensitive: true, enough: true, b: { leads: 3 } });
});
