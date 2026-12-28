import { dailyLossScenarios } from "../dailyLoss";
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

it("일중 한도 도달 뒤 반등해도 첫 점검 가격을 보존하며 A/B와 다음 날을 독립 계산한다", () => {
  const first = pair(0, -1, 1);
  const second = pair(0, 2, -1);
  second.startedAt = new Date(now + 60_000).toISOString();
  second.a.finishedAt = second.b.finishedAt = new Date(now + 120_000).toISOString();
  second.a.liquidationPoints = [{ at: now + 90_000, adjustedPct: -1.5 }];
  const third = pair(0, -3, -1);
  third.startedAt = new Date(now + 180_000).toISOString();
  third.a.finishedAt = third.b.finishedAt = third.startedAt;
  const rows = [third, second, first, pair(1)];
  const before = structuredClone(rows);
  const [next, day] = dailyLossScenarios(rows);
  expect(day.a).toMatchObject({ stoppedAt: now + 90_000, limitedPct: expect.closeTo(-2.485), skipped: 1 });
  expect(day.b.stoppedAt).toBeUndefined();
  expect(day.b.actualPct).toEqual(day.b.limitedPct);
  expect(next.a.limitedPct).toBeCloseTo(0.5);
  expect(rows).toEqual(before);
});

it("과거 종료 기록의 정확히 2% 경계, 불완전일과 버전·비용 분리", () => {
  const record = pair(0, -2, -1);
  const days = dailyLossScenarios([record, { ...pair(0), version: "v2" },
    { ...pair(0), costBps: 30, exclusion: "gap" }]);
  expect(days).toHaveLength(3);
  expect(days.find(d => d.key.endsWith("test/25"))).toMatchObject({
    legacy: true, incomplete: false, a: { stoppedAt: now },
  });
  expect(days.find(d => d.costBps === 30)?.incomplete).toBe(true);
});

it("과거 기록과 C/D 누락분은 네 전략 공통 집계에서만 뺀다", () => {
  const full = { ...pair(1), c: pair(1).a, d: pair(1).b };
  const [result] = weeklyComparisons([pair(0), full, { ...full, fourExclusion: "gap" }]);
  expect(result.a.wins).toBe(9);
  expect(result.four).toMatchObject({ sessions: 1, excluded: 2, a: { wins: 3 }, d: { losses: 1 } });
  expect(weeklyComparisons(week)[0].four).toBeUndefined();
  expect(dailyLossScenarios([pair(1), full])[0].d).toBeUndefined();
});
