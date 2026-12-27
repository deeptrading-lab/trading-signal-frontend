import type { SessionIdentity } from "./session";

export const REVIEW_TTL = 2 * 60 * 60;
export const isReviewer = (identity: SessionIdentity | null) =>
  identity?.sub?.startsWith("review:") === true;

// 새 API가 생겨도 자동으로 검토자에게 개방되지 않게 조회 경로만 열어 둔다.
const pages = /^\/(?:market|dashboard|analyze|stock(?:\/\d{6})?|swing|watchlist|profile)?$/;
const market = /^\/api\/market\/(?:sparklines|snapshot|indices|sectors(?:\/[\w-]+\/constituents)?|calendar|volume-rank|exchange-rate|fluctuation|ticker|fear-greed)$/;
const stock = /^\/api\/stock\/(?:snapshot|trades|chart|daily|search|chart-minute|price|description|orderbook|warnings(?:\/batch)?|investors)$/;
const other = /^\/api\/(?:swing\/(?:screener|(?:judgment|note)\/\d{6})|disclosure\/(?:list|company)|flow\/top10|watchlist)$/;

export function canReview(method: string, url: URL): boolean {
  if (url.searchParams.get("fresh") === "1") return false;
  if (method !== "GET" && method !== "HEAD") return false;
  const path = url.pathname;
  if (path === "/api/stock/ai-analysis/providers") return process.env.VERCEL === "1";
  if (path === "/api/market/analysis") return url.searchParams.get("mode") === "latest";
  return pages.test(path) || market.test(path) || stock.test(path) || other.test(path);
}
