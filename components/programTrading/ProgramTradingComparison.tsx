import { COMPARISON_COPY as C } from "@/lib/copy/programTrading/programTrading";
import type { PaperComparison, TrackResult } from "@/lib/types/programTrading/programTrading";
import type { weeklyComparisons } from "@/lib/server/programTrading/comparison";
import { cn } from "@/lib/utils/cn";

function pct(value: number) {
  return `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
}

type CardData = TrackResult & { drawdown?: number; leads?: number };
type Week = ReturnType<typeof weeklyComparisons>[number];

function ComparisonCards({ a, b }: { a: CardData; b: CardData }) {
  return <div className="grid gap-sm sm:grid-cols-2">
    {[a, b].map((track, index) => (
      <div key={index} className="space-y-xs rounded-lg border border-border-line bg-surface p-md text-body-sm tabular-nums">
        <div className="flex flex-wrap items-center justify-between gap-xs">
          <h3 className="font-semibold text-text-strong">{index ? C.b : C.a}</h3>
          {track.finishedAt !== undefined && <span className="text-text-muted">{track.finishedAt ? C.ended : C.current}</span>}
        </div>
        <div className="flex flex-wrap items-baseline gap-sm">
          <span className={cn("text-h2 font-bold text-text-strong", track.adjustedPct > 0 && "text-signal-up", track.adjustedPct < 0 && "text-signal-down")}>
            {pct(track.adjustedPct)}
          </span>
          <span className="text-text-muted">{C.adjusted}</span>
        </div>
        <p className="text-text-strong">{C.record(track.wins, track.draws, track.losses)} · {C.gross} {pct(track.returnPct)}</p>
        {track.drawdown != null && track.leads != null && <p className="text-text-muted">
          {C.drawdown} {track.drawdown.toFixed(2)}% · {C.lead(track.leads)}
        </p>}
      </div>
    ))}
  </div>;
}

export function ProgramTradingComparison({ comparison }: { comparison: PaperComparison }) {
  return <section className="space-y-sm" aria-label={C.title}>
    <h2 className="text-h2 font-bold text-text-strong">{C.title}</h2>
    <ComparisonCards {...comparison} />
    <div className="space-y-xs text-body-sm text-text-muted">
      <p>{C.hint}</p>
      <p>{C.cost(comparison.costBps)}</p>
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
        {week.days > 0 && <ComparisonCards {...week} />}
        <p className="text-body-sm font-semibold text-text-strong">{week.candidate ? C.candidate(week.candidate) : week.sensitive ? C.sensitive : week.enough ? C.hold : C.collecting}</p>
        <p className="wrap-anywhere text-body-sm text-text-muted">{week.version} · {C.cost(week.costBps)}</p>
      </div>
    </details>)}
  </section>;
}
