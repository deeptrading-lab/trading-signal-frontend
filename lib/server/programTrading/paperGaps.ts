import { BFF_TIMEOUT_SENTINEL } from "@/lib/server/bffUtils";
import type { PaperGap, TradingState } from "@/lib/types/programTrading/programTrading";

export function paperGap(reason: PaperGap["reason"], error?: unknown, tickers?: string[]): PaperGap {
  const status = (error as { status?: unknown } | null)?.status;
  if (error instanceof Error && error.message === BFF_TIMEOUT_SENTINEL) {
    reason = reason === "prices" ? "priceTimeout" : "candidateTimeout";
  }
  return { at: Date.now(), reason, tickers, status: typeof status === "number" ? status : undefined };
}

export function markGap(state: TradingState, gap: PaperGap) {
  state.dataGap = true;
  (state.gaps ??= []).push(gap);
}
