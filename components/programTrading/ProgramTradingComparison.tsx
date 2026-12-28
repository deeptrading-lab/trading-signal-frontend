import { isoToKstHm } from "@/lib/api/toss/kst";
import type { dailyLossScenarios } from "@/lib/server/programTrading/dailyLoss";
import { COMPARISON_COPY as C } from "@/lib/copy/programTrading/programTrading";
import { exitModes, type ExitMode, type ExitStats, trackKeys, type MinuteRange, type PaperComparison, type TrackResult } from "@/lib/types/programTrading/programTrading";
import type { weeklyComparisons } from "@/lib/server/programTrading/comparison";
import { cn } from "@/lib/utils/cn";

function pct(value: number) {
  return `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
}

type CardData = TrackResult & { drawdown?: number; leads?: number };
type Week = ReturnType<typeof weeklyComparisons>[number];

function ComparisonCards({ a, b, c, d }: { a: CardData; b: CardData; c?: CardData; d?: CardData }) {
  return <div className="grid gap-sm sm:grid-cols-2">
    {[a, b, c, d].map((track, index) => track && (
      <div key={index} className="space-y-xs rounded-lg border border-border-line bg-surface p-md text-body-sm tabular-nums">
        <div className="flex flex-wrap items-center justify-between gap-xs">
          <h3 className="font-semibold text-text-strong">{C[trackKeys[index]]}</h3>
          {track.finishedAt !== undefined && <span className="text-text-muted">{track.finishedAt ? C.ended : C.current}</span>}
        </div>
        <div className="flex flex-wrap items-baseline gap-sm">
          <span className={cn("text-h2 font-bold text-text-strong", track.adjustedPct > 0 && "text-signal-up", track.adjustedPct < 0 && "text-signal-down")}>
            {pct(track.adjustedPct)}
          </span>
          <span className="text-text-muted">{C.adjusted}</span>
        </div>
        <p className="text-text-strong">{C.record(track.wins, track.draws, track.losses)} · {C.gross} {pct(track.returnPct)}</p>
        {track.drawdown != null && <p className="text-text-muted">
          {C.drawdown} {track.drawdown.toFixed(2)}% {track.leads != null && `· ${C.lead(track.leads)}`}
        </p>}
      </div>
    ))}
  </div>;
}

function rangeLabel(range?: MinuteRange) {
  if (!range) return "—";
  if (!range.expected) return C.rangeEmpty;
  const count = `${range.received}/${range.expected}`;
  return range.failed ? `${count} · ${C.rangeFailed}` : range.received < range.expected ? `${count} · ${C.rangePartial}` : count;
}

function PriceFlows({ comparison }: { comparison: PaperComparison }) {
  const percentage = (value?: number) => value == null ? "—" : pct(value);
  if (!trackKeys.some(key => comparison[key]?.observations?.length)) return null;
  return <details className="space-y-sm">
    <summary className="cursor-pointer font-semibold text-text-strong">{C.flowTitle}</summary>
    <p>{C.flowHint}</p>
    <p>{C.rangeHint}</p>
    {trackKeys.map(key => {
      const rows = comparison[key]?.observations;
      if (!rows?.length) return null;
      return <div key={key} className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-right tabular-nums">
          <caption className="text-left font-semibold text-text-strong">{C[key]}</caption>
          <thead><tr>{C.columns.map(label => <th key={label} scope="col" className="px-sm py-xs">{label}</th>)}</tr></thead>
          <tbody>{rows.map((row, index) => <tr key={index} className="border-t border-border-line text-text-strong">
            {[isoToKstHm(new Date(row.at).toISOString()), row.name || row.ticker, row.rank ?? "—", row.entry.toLocaleString("ko-KR"),
              pct(row.baselinePct), percentage(row.flow?.change3), percentage(row.flow?.change5), percentage(row.flow?.change10),
              percentage(row.flow?.fromHigh10), row.flow?.volume5?.toLocaleString("ko-KR") ?? "—",
              percentage(row.peakPct), percentage(row.troughPct), percentage(row.exitPct), row.samples,
              row.rangePending ? C.rangePending : rangeLabel(row.minuteRange), row.closed ? C.closedPosition : C.openPosition,
            ].map((value, i) => <td key={i} className="px-sm py-xs">{value}</td>)}
          </tr>)}</tbody>
        </table>
      </div>;
    })}
  </details>;
}

function ExitCards({ results }: { results: Record<ExitMode, ExitStats> }) {
  return <div className="grid gap-xs sm:grid-cols-3">
    {exitModes.map(mode => {
      const stats = results[mode];
      const diff = stats.adjustedPct - results.fixed5.adjustedPct;
      return <div key={mode} className="rounded-lg border border-border-line bg-surface p-sm tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-xs">
          <span>{C.exitMode[mode]}</span>
          <strong className="text-text-strong">{pct(stats.adjustedPct)}</strong>
        </div>
        <div className="flex flex-wrap justify-between gap-xs">
          <span>{C.exitMoney(stats.adjustedNet)}</span>
          {mode !== "fixed5" && <span className={cn(diff > 0 && "text-signal-up", diff < 0 && "text-signal-down")}>{pct(diff)}p</span>}
        </div>
        <p>{C.exitCount(stats.count, stats.wins, stats.skipped)}</p>
      </div>;
    })}
  </div>;
}

function ExitComparison({ comparison }: { comparison: PaperComparison }) {
  if (!trackKeys.some(k => comparison[k]?.exitExperiment)) return null;
  const ended = trackKeys.every(k => !comparison[k] || comparison[k]?.finishedAt);
  return <details open={ended} className="space-y-sm rounded-lg bg-surface-muted p-sm">
    <summary className="cursor-pointer font-semibold text-text-strong">{C.exitTitle}</summary>
    <p>{C.exitHint}</p>
    <p>{C.exitRules}</p>
    <p>{C.exitLimit}</p>
    {trackKeys.map(key => {
      const experiment = comparison[key]?.exitExperiment;
      if (!experiment) return null;
      return <div key={key} className="space-y-xs">
        <h3 className="font-semibold text-text-strong">{C[key]}</h3>
        {experiment.status === "ready" ? <>
          <ExitCards results={experiment.results} />
          <details>
            <summary className="cursor-pointer">{C.exitTrades}</summary>
            {exitModes.map(mode => <div key={mode} className="py-xs">
              <h4 className="font-semibold">{C.exitMode[mode]}</h4>
              {experiment.results[mode].exits.map(exit => <p key={exit.buyId} className="tabular-nums">
                {isoToKstHm(new Date(exit.at).toISOString())} · {exit.ticker} · {C.exitReason[exit.reason]} · {C.exitShares(exit.quantity)} × {C.exitMoney(exit.price)} · {C.exitMoney(exit.adjustedNet)}
              </p>)}
            </div>)}
          </details>
        </> : <p>{ended && experiment.status === "pending" ? C.exitComputing : C.exitStatus[experiment.status]}</p>}
      </div>;
    })}
  </details>;
}

export function ProgramTradingComparison({ comparison }: { comparison: PaperComparison }) {
  return <section className="space-y-sm" aria-label={C.title}>
    <h2 className="text-h2 font-bold text-text-strong">{C.title}</h2>
    <ComparisonCards {...comparison} />
    <div className="space-y-xs text-body-sm text-text-muted">
      <p>{C.hint}</p>
      {comparison.c && <p>{C.extra}</p>}
      <ExitComparison comparison={comparison} />
      <PriceFlows comparison={comparison} />
      <p>{C.cost(comparison.costBps)}</p>
      {trackKeys.map(key => {
        const gaps = comparison[key]?.gaps;
        return gaps?.length ? <details key={key}>
          <summary className="cursor-pointer">{key.toUpperCase()} · {C.gaps} ({gaps.length})</summary>
          {gaps.map((gap, i) => <p key={i} className="break-words">
            {isoToKstHm(new Date(gap.at).toISOString())} · {C.reasons[gap.reason]} {gap.status} {gap.tickers?.join(", ")}
          </p>)}
        </details> : null;
      })}
      {comparison.fourExclusion && <p>{C.fourExcluded} · {C.excluded[comparison.fourExclusion]}</p>}
      {comparison.exclusion && <p>{C.excludedLabel} · {C.excluded[comparison.exclusion]}</p>}
    </div>
  </section>;
}

export function ProgramTradingWeeks({ weeks, recent }: { weeks: Week[]; recent?: Week }) {
  if (!weeks.length) return null;
  return <section className="space-y-sm" aria-label={C.weekly}>
    <h2 className="text-h2 font-bold text-text-strong">{C.weekly}</h2>
    <p className="text-body-sm text-text-muted">{C.rules} {C.criteria}</p>
    {(recent ? [recent, ...weeks] : weeks).map((week, index) => <details key={week.key} open={index === 0} className="border-y border-border-line py-sm">
      <summary className="cursor-pointer text-body-sm font-semibold text-text-strong">
        {week === recent && C.recent} {week.start} · {C.sample(week.days, week.excluded)}
      </summary>
      <div className="mt-sm space-y-sm">
        {week.exitSummary?.some(t => t.results) && <details className="space-y-sm text-body-sm text-text-muted">
          <summary className="cursor-pointer font-semibold text-text-strong">{C.exitWeekly}</summary>
          <p>{C.exitHint} {C.exitPool}</p>
          {week.exitSummary.map(({ track, sessions, results }) => results && sessions ? <div key={track} className="space-y-xs">
            <h3 className="font-semibold text-text-strong">{C[track]} · {C.exitSessions(sessions)}</h3>
            <ExitCards results={results} />
          </div> : null)}
        </details>}
        {week.four && <>
          <h3 className="font-semibold">{C.common(week.four.sessions, week.four.excluded)}</h3>
          <ComparisonCards {...week.four} />
          <h3 className="font-semibold">{C.pair}</h3>
        </>}
        {week.days > 0 && <ComparisonCards a={week.a} b={week.b} />}
        <p className="text-body-sm font-semibold text-text-strong">{week.candidate ? C.candidate(week.candidate) : week.sensitive ? C.sensitive : week.enough ? C.hold : C.collecting}</p>
        <p className="wrap-anywhere text-body-sm text-text-muted">{week.version} · {C.cost(week.costBps)}</p>
      </div>
    </details>)}
  </section>;
}

export function ProgramDailyLoss({ days }: { days: ReturnType<typeof dailyLossScenarios> }) {
  if (!days.length) return null;
  return <section className="space-y-sm" aria-label={C.daily}>
    <h2 className="text-h2 font-bold text-text-strong">{C.daily}</h2>
    <p className="text-body-sm text-text-muted">{C.dailyHint}</p>
    {days.map((day, i) => <details key={day.key} open={i === 0} className="space-y-xs border-y border-border-line py-sm text-body-sm">
      <summary className="cursor-pointer font-semibold">{day.date} · {C.limit(day.limitPct, day.costBps)}</summary>
      {day.incomplete && <p>{C.incomplete}</p>}
      {day.legacy && <p>{C.legacy}</p>}
      {day.extraIncomplete && <p>{C.extraIncomplete}</p>}
      {[day.a, day.b, day.c, day.d].map((track, index) => track && <div key={index} className="rounded-lg bg-surface p-sm tabular-nums">
        <p>{trackKeys[index].toUpperCase()} · {C.original} {pct(track.actualPct)} → <strong>{C.limited} {pct(track.limitedPct)}</strong></p>
        <p className="text-text-muted">{track.stoppedAt === undefined ? C.noStop :
          C.stopped(isoToKstHm(new Date(track.stoppedAt).toISOString())!, track.skipped)}</p>
      </div>)}
    </details>)}
  </section>;
}
