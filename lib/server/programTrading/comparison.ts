import { addDaysToDash, isoToKstDate } from "@/lib/api/toss/kst";
import { COMPARISON_COPY as C } from "@/lib/copy/programTrading/programTrading";
import { exitModes, trackKeys, type ExitMode, type ExitStats } from "@/lib/types/programTrading/programTrading";
import type { CandidateSnapshot, MarketCheck, PaperComparison, TrackResult, TradingState } from "@/lib/types/programTrading/programTrading";
import { observations } from "./entryFlow";
import { RULES, RULES_VERSION } from "./engine";

export function assessMarket(snapshot: CandidateSnapshot, date: string, now: number): MarketCheck {
  const { breadth, rankedAt } = snapshot;
  const age = now - Date.parse(rankedAt ?? "");
  if (snapshot.status === "unavailable" || !breadth || isoToKstDate(rankedAt) !== date
    || !(age >= 0 && age <= RULES.entryRankingFreshnessMs)
    || !Number.isInteger(breadth.total) || breadth.total < RULES.breadthMinStocks || breadth.total > RULES.rankingCount
    || !Number.isInteger(breadth.rising) || breadth.rising < 0 || breadth.rising > breadth.total) {
    return { date, status: "unavailable", message: C.unavailable };
  }
  const { rising, total } = breadth;
  const passed = rising * 100 >= total * RULES.breadthMinRisingPercent;
  return { date, breadth, status: passed ? "passed" : "weak", message: (passed ? C.passed : C.weak)(rising, total) };
}

function result(state: TradingState): TrackResult {
  let costs = 0, wins = 0, draws = 0, losses = 0;
  for (const trade of state.trades) {
    if (trade.side !== "sell") continue;
    const cost = Math.ceil(trade.price * trade.quantity * RULES.comparisonCostBps / 10_000);
    costs += cost;
    const adjusted = (trade.net ?? 0) - cost;
    if (adjusted > 0) wins++;
    else if (adjusted < 0) losses++;
    else draws++;
  }
  const base = state.lifecycle!.beforeBalance;
  return {
    exitExperiment: state.exitExperiment, observations: observations(state), gaps: state.gaps, liquidationPoints: state.liquidationPoints,
    returnPct: (state.equity - base) / base * 100,
    adjustedPct: (state.equity - costs - base) / base * 100,
    wins, draws, losses, cause: state.lifecycle?.stopCause, finishedAt: state.lifecycle?.finishedAt,
  };
}

export function compareTracks(state: TradingState): PaperComparison | undefined {
  const b = state.challenger;
  if (!b || !state.lifecycle?.startedAt || !b.lifecycle || state.marketCheck?.status !== "passed") return;
  const tracks = [state, b];
  const extra = state.c && state.d ? [state.c, state.d] : [];
  const exclusion = tracks.some(t => t.lifecycle?.forcedAt) ? "forced"
    : tracks.some(t => t.lifecycle?.stopCause === "manual") ? "manual"
    : tracks.some(t => t.dataGap) ? "gap"
    : tracks.every(t => t.lifecycle?.status === "completed" && !t.trades.length) ? "inactive" : undefined;
  return {
    version: state.policyVersion ?? RULES_VERSION, startedAt: state.lifecycle.startedAt,
    c: state.c && result(state.c), d: state.d && result(state.d),
    fourExclusion: extra.some(t => t.lifecycle?.forcedAt) ? "forced"
      : extra.some(t => t.lifecycle?.stopCause === "manual") ? "manual"
      : extra.some(t => t.dataGap) ? "gap" : undefined,
    costBps: RULES.comparisonCostBps, a: result(state), b: result(b), exclusion,
  };
}

type Track = "a" | "b" | "c" | "d";

function summarize(rows: PaperComparison[], key: Track) {
  let gross = 1, adjusted = 1, peak = 1, drawdown = 0, wins = 0, draws = 0, losses = 0;
  const days = new Map<string, number>();
  for (const row of rows) {
    const day = isoToKstDate(row.startedAt)!;
    const t = row[key]!;
    gross *= 1 + t.returnPct / 100;
    const factor = 1 + t.adjustedPct / 100;
    adjusted *= factor;
    peak = Math.max(peak, adjusted);
    drawdown = Math.max(drawdown, 100 * (1 - adjusted / peak));
    days.set(day, (days.get(day) ?? 1) * factor);
    wins += t.wins;
    draws += t.draws;
    losses += t.losses;
  }
  return { returnPct: (gross - 1) * 100, adjustedPct: (adjusted - 1) * 100, wins, draws, losses, drawdown, days };
}

export function weeklyComparisons(records: PaperComparison[]) {
  const groups = new Map<string, PaperComparison[]>();
  for (const record of records) {
    const date = isoToKstDate(record.startedAt);
    if (!date || !record.a.finishedAt || !record.b.finishedAt) continue;
    const monday = addDaysToDash(date, -((new Date(date).getUTCDay() + 6) % 7));
    const key = [monday, record.version, record.costBps].join("/");
    const group = groups.get(key) ?? [];
    group.push(record);
    groups.set(key, group);
  }
  return [...groups].sort(([a], [b]) => b.localeCompare(a)).map(([key, group]) =>
    summarizePeriod(key, group));
}

// A holiday or a no-trade day should not prevent comparison forever.
// Only pool sessions with the latest strategy pair and the same cost assumption.
export function recentComparison(records: PaperComparison[]) {
  const finished = records.filter(row => row.a.finishedAt && row.b.finishedAt && isoToKstDate(row.startedAt))
    .sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt));
  const latest = finished[0];
  if (!latest) return;
  const matching = finished.filter(row => row.version === latest.version && row.costBps === latest.costBps);
  const dates = [...new Set(matching.filter(row => !row.exclusion).map(row => isoToKstDate(row.startedAt)!))];
  const first = dates[4];
  if (!first || Date.parse(dates[0]) - Date.parse(first) <= 4 * 86_400_000) return;
  return summarizePeriod(first + "/recent", matching.filter(row => isoToKstDate(row.startedAt)! >= first));
}

export function summarizeExits(rows: PaperComparison[], key: Track) {
  const ready = rows.flatMap(row => {
    const experiment = row[key]?.exitExperiment;
    if (row.exclusion || (key === "c" || key === "d") && row.fourExclusion || experiment?.status !== "ready") return [];
    return [experiment.results];
  });
  if (!ready.length) return;
  const results = {} as Record<ExitMode, ExitStats>;
  for (const mode of exitModes) {
    let factor = 1, adjustedNet = 0, count = 0, wins = 0, skipped = 0;
    for (const row of ready) {
      const stats = row[mode];
      factor *= 1 + stats.adjustedPct / 100;
      adjustedNet += stats.adjustedNet;
      count += stats.count;
      wins += stats.wins;
      skipped += stats.skipped;
    }
    results[mode] = { adjustedPct: (factor - 1) * 100, adjustedNet, count, wins, skipped };
  }
  return { sessions: ready.length, results };
}

function summarizePeriod(key: string, group: PaperComparison[]) {
  const valid = group.filter(row => !row.exclusion).sort((x, y) => Date.parse(x.startedAt) - Date.parse(y.startedAt));
  const exitSummary = trackKeys.map(track => ({ track, ...summarizeExits(valid, track) }));
  const common = valid.filter(r => r.c?.finishedAt && r.d?.finishedAt && !r.fourExclusion);
  const four = common.length ? {
    a: summarize(common, "a"), b: summarize(common, "b"), c: summarize(common, "c"), d: summarize(common, "d"),
    sessions: common.length, excluded: group.length - common.length,
  } : undefined;
  const a = summarize(valid, "a");
  const b = summarize(valid, "b");
  const leads = (x: typeof a, y: typeof b) => [...x.days].filter(([day, value]) => value > y.days.get(day)!).length;
  const enough = a.days.size >= 5 && [a, b].every(track => track.wins + track.draws + track.losses >= 20);
  const qualifies = (x: typeof a, y: typeof b) => enough && x.adjustedPct > 0 && x.adjustedPct > y.adjustedPct
    && x.drawdown <= y.drawdown && leads(x, y) >= 3;
  // Drop each paired date together, including every session started that day.
  const robust = (x: typeof a, y: typeof b) => [...x.days.keys()].every(omit => {
    let first = 1, second = 1;
    for (const [day, factor] of x.days) {
      if (day === omit) continue;
      first *= factor;
      second *= y.days.get(day)!;
    }
    return first > second + 1e-12;
  });
  const leader = qualifies(a, b) ? "A" : qualifies(b, a) ? "B" : null;
  const sensitive = leader === "A" ? !robust(a, b) : leader === "B" && !robust(b, a);
  return {
    key, start: key.split("/")[0], version: group[0].version, costBps: group[0].costBps,
    days: a.days.size, excluded: group.length - valid.length, enough,
    a: { ...a, leads: leads(a, b) }, b: { ...b, leads: leads(b, a) },
    exitSummary, four, sensitive, candidate: sensitive ? null : leader,
  };
}
