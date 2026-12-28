import { isoToKstDate } from "@/lib/api/toss/kst";
import type { PaperComparison, TradingState } from "@/lib/types/programTrading/programTrading";
import { RULES } from "./engine";

// A/B 원장에는 주문을 추가하지 않고, 유효 시세 점검 시 전량 매도했을 때의 비용까지 기록한다.
export function recordLiquidationPoint(state: TradingState, at: number) {
  if (!state.lifecycle || state.missingPrice || !state.positions.length) return;
  const cost = (price: number, quantity: number) => Math.ceil(price * quantity * RULES.comparisonCostBps / 10_000);
  const realized = state.trades.reduce((sum, t) => sum + (t.side === "sell" ? cost(t.price, t.quantity) : 0), 0);
  const pending = state.positions.reduce((sum, p) => sum + cost(p.mark, p.quantity), 0);
  const base = state.lifecycle.beforeBalance;
  (state.liquidationPoints ??= []).push({ at, adjustedPct: (state.equity - realized - pending - base) / base * 100 });
}

const limitPct = 2;

function simulate(rows: PaperComparison[], key: "a" | "b" | "c" | "d") {
  let actual = 1, limited = 1, skipped = 0;
  let stoppedAt: number | undefined;
  for (const row of rows) {
    const track = row[key]!;
    const end = actual * (1 + track.adjustedPct / 100);
    if (stoppedAt !== undefined) skipped++;
    else {
      const points = [...(track.liquidationPoints ?? []), { at: Date.parse(track.finishedAt!), adjustedPct: track.adjustedPct }];
      const hit = points.find(point => actual * (1 + point.adjustedPct / 100) <= 1 - limitPct / 100 + 1e-12);
      stoppedAt = hit?.at;
      limited = hit ? actual * (1 + hit.adjustedPct / 100) : end;
    }
    actual = end;
  }
  return { actualPct: (actual - 1) * 100, limitedPct: (limited - 1) * 100, stoppedAt, skipped };
}

export function dailyLossScenarios(records: PaperComparison[]) {
  const days = new Map<string, PaperComparison[]>();
  for (const row of records) {
    const date = isoToKstDate(row.startedAt);
    if (!date || !row.a.finishedAt || !row.b.finishedAt || row.exclusion === "inactive") continue;
    const key = [date, row.version, row.costBps].join("/");
    const rows = days.get(key) ?? [];
    rows.push(row);
    days.set(key, rows);
  }
  return [...days].sort(([a], [b]) => b.localeCompare(a)).map(([key, rows]) => {
    rows.sort((a, b) => Date.parse(a.startedAt) - Date.parse(b.startedAt));
    // 누락일의 중간 세션을 빼면 일중 손실 경로가 달라지므로 하루 전체를 참고용으로 구분한다.
    const four = rows.every(r => r.c?.finishedAt && r.d?.finishedAt && r.c.liquidationPoints && r.d.liquidationPoints);
    return {
      c: four ? simulate(rows, "c") : undefined, d: four ? simulate(rows, "d") : undefined,
      extraIncomplete: four && rows.some(r => !!r.fourExclusion),
      key, date: key.split("/")[0], limitPct, costBps: rows[0].costBps,
      incomplete: rows.some(r => !!r.exclusion),
      legacy: rows.some(r => !r.a.liquidationPoints || !r.b.liquidationPoints),
      a: simulate(rows, "a"), b: simulate(rows, "b"),
    };
  });
}
