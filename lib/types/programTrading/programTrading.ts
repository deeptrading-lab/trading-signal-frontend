export type Command = "start" | "pause" | "flatten" | "sync-assets";
export type ProgramTradingAction = Command | "new-session";
export type Reason = "afternoon-profit" | "volume-rank" | "last-mark" | "breakout" | "stop" | "target" | "close" | "kill" | "manual" | "timeout" | "trail" | "time-exit" | "session-target" | "loss-streak" | "trade-limit" | "data-gap";
export type EntrySignal = { closedAt: number; open: number; high: number; low: number; close: number; previousHigh: number; volumeRatio: number };
export type Quote = { bid?: number; ask?: number; bidQty?: number; askQty?: number; signal?: EntrySignal; receivedAt?: number; ticker: string; name: string; price: number; previousHigh: number; volumeRatio: number; spreadBps: number; ageMs: number; halted: boolean };
export type Excursion = { high: number; low: number; samples: number; lastAt?: number };
export type EntryFlow = { change3?: number; change5?: number; change10?: number; volume5?: number; fromHigh10?: number };
export type MinuteRange = {
  expected: number; received: number; high?: number; low?: number; failed: boolean;
};
export type TradeObservation = {
  minuteRange?: MinuteRange; rangePending?: boolean;
  ticker: string; name?: string; entry: number; at: number; rank?: number; baselinePct: number;
  flow?: EntryFlow; exitPct?: number; peakPct?: number; troughPct?: number; samples: number; closed: boolean;
};
export type Position = { excursion?: Excursion; enteredAt?: number; lastFreshAt?: number; bidMark?: number; peakNet?: number; ticker: string; name?: string; quantity: number; entry: number; mark: number };
export type TradeEvidence = { excursion?: Excursion; quote?: Quote; candidate?: ProgramCandidate; candidateCheckedAt: string; rules: Record<string, number>; observedAt: number; entryAt?: number; peakNet?: number };
export type Trade = { evidence?: TradeEvidence; feeEstimated?: boolean; id: string; minute: number; ticker: string; name?: string; side: "buy" | "sell"; quantity: number; price: number; fee: number; reason: Reason; net: number | null };
export type MarketBreadth = { total: number; rising: number };
export type MarketCheck = {
  date: string;
  status: "checking" | "passed" | "weak" | "unavailable";
  message: string;
  breadth?: MarketBreadth;
};
export type PaperGap = {
  at: number;
  reason: "restart" | "pause" | "prices" | "ranking" | "stale" | "masters" | "trades" | "candidateTimeout" | "priceTimeout";
  tickers?: string[];
  status?: number;
};
export type LiquidationPoint = { at: number; adjustedPct: number };
export const exitModes = ["fixed5", "fixed1", "trailing"] as const;
export type ExitMode = typeof exitModes[number];
export type VirtualExit = {
  buyId: string; ticker: string; at: number; price: number; quantity: number; adjustedNet: number;
  reason: "stop" | "target" | "trail" | "session-loss" | "afternoon-profit" | "boundary";
  peak?: number;
};
export type ExitStats = { adjustedPct: number; adjustedNet: number; count: number; wins: number; skipped: number };
export type ExitResult = ExitStats & { exits: VirtualExit[] };
export type ExitExperiment = { status: "pending" | "empty" | "missing" } |
  { status: "ready"; end: number; results: Record<ExitMode, ExitResult> };
export type TrackResult = {
  exitExperiment?: ExitExperiment;
  observations?: TradeObservation[];
  gaps?: PaperGap[];
  liquidationPoints?: LiquidationPoint[];
  returnPct: number;
  adjustedPct: number;
  wins: number;
  draws: number;
  losses: number;
  finishedAt?: string | null;
  cause?: TradingLifecycle["stopCause"];
};
export type PaperComparison = {
  version: string;
  startedAt: string;
  costBps: number;
  a: TrackResult;
  b: TrackResult;
  c?: TrackResult;
  d?: TrackResult;
  fourExclusion?: PaperComparison["exclusion"];
  exclusion?: "manual" | "forced" | "inactive" | "gap" | "audit";
};
export const trackKeys = ["a", "b", "c", "d"] as const;
export type TrackKey = typeof trackKeys[number];
export function paperTracks(state: TradingState) {
  return [state, state.challenger, state.c, state.d].filter((t): t is TradingState => !!t);
}
export type TradingState = {
  c?: TradingState;
  d?: TradingState;
  strategy?: "C" | "D";
  exitExperiment?: ExitExperiment;
  minuteRanges?: Record<string, MinuteRange>;
  entryFlows?: Record<string, EntryFlow>;
  challenger?: TradingState;
  marketCheck?: MarketCheck;
  dataGap?: boolean;
  gaps?: PaperGap[];
  liquidationPoints?: LiquidationPoint[];
  missingPrice?: boolean;
  comparison?: PaperComparison;
  entryBaseline?: CandidateSnapshot; assetSyncStatus?: "pending" | "saved" | "error"; assetSyncError?: string; policyVersion?: string; lastStepAt?: number; entryCount?: number; lossStreak?: number; blockedTickers?: string[]; signalTimes?: Record<string, number>; executionMode?: "toss-paper"; startBlockReason?: string; nextCandidateAt?: number; nextPriceAt?: number; lifecycle?: TradingLifecycle; version: 1; candidates: CandidateSnapshot; running: boolean; killed: boolean; tick: number; minute: number; cash: number; initial: number; equity: number; realized: number; positions: Position[]; trades: Trade[]; quotes: Quote[]; cooldown?: Record<string, number>; updatedAt: string; lastError: string | null };

export type CandidateSource = "volume" | "foreign" | "institution" | "watchlist";
export type EntryConfirmation = { ticks?: { at: number; price: number; volume: number }[]; baselineAt: number; baselinePrice: number; currentAt: number; currentPrice: number; buyVolume: number; sellVolume: number; sampleCount: number; method: "tick-rule"; isApproximation: true };
export type ProgramCandidate = { entryConfirmation?: EntryConfirmation; ticker: string; name: string; price: number; changePercent: number; previousClose: number; sources: CandidateSource[]; volume?: number; rank?: number };
export type CandidateSnapshot = {
  gaps?: PaperGap[];
  breadth?: MarketBreadth;
  diagnostics?: { rankingAgeMs: number; volumeCandidates: number; stockCandidates: number; risingCandidates?: number; confirmedCandidates?: number; tradeFailures?: number };
  phase?: "baseline" | "confirmed";
  status: "ready" | "empty" | "unavailable";
  rows: ProgramCandidate[];
  checkedAt: string;
  rankedAt?: string;
  expiresAt: string;
};

export type TradingLifecycle = {
  status: "idle" | "running" | "stopping" | "completed";
  startedAt: string | null;
  finishedAt: string | null;
  stopRequestedAt?: string;
  stopCause?: "afternoon-profit" | "manual" | "close" | "kill" | "session-target" | "session-loss" | "loss-streak" | "trade-limit" | "data-gap";
  forcedAt?: string;
  beforeBalance: number;
  afterBalance: number | null;
  returnPct: number | null;
  targetReturnPct: number;
  reviewDecision: "pending" | "keep" | "review";
};

export type PaperSessionReview = {
  comparison?: PaperComparison;
  marketCheck?: MarketCheck;
  lifecycle: TradingLifecycle;
  balanceChange: number;
  ledgerNet: number;
  realized: number;
  closedTrades: number;
  decision: TradingLifecycle["reviewDecision"];
  proposals: string[];
  audit?: PaperReviewAudit;
};

export type PaperPerformancePoint = {
  id: string;
  finishedAt: string;
  returnPct: number;
  balanceChange: number;
};

export type PaperReviewFinding = { title: string; evidence: string };

export type PaperReviewAudit = {
  codeReference: string;
  verified: PaperReviewFinding[];
  issues: PaperReviewFinding[];
  unverified: PaperReviewFinding[];
  hypotheses: PaperReviewFinding[];
};

export type PaperReviewEvent = { id: string; created_at: string } & (
  | { kind: "evaluation"; score: number; details: { summary: string; limitations: string[]; proposals: string[] } }
  | { kind: "applied"; score: null; details: PaperAppliedChange }
);


export type PaperAppliedChange = { description: string } & (
  | { revision: string; patchId?: never }
  | { patchId: string; evaluationId: string; files: string[]; revision?: never }
);

export type PaperImprovementJob = {
  sessionId: string;
  evaluationId: string;
  stage: "preparing" | "verifying" | "completed" | "failed" | "history-pending";
  message?: string;
};
