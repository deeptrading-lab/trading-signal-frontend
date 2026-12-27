import { createHmac } from "node:crypto";
import { getSupabaseServiceConfig } from "@/lib/server/supabase/egressGuard";

// 공유 로그인 ID를 실제 수신 가능한 메일 주소나 Google 계정에 연결하지 않는다.
export function reviewerAlias(email: string, key: string) {
  return "review-" + createHmac("sha256", key).update("finsight-review:").update(email).digest("hex").slice(0, 40) + "@example.com";
}

export async function authenticateReviewer(email: string, password: string) {
  const config = getSupabaseServiceConfig();
  if (!config) throw new Error("review unavailable");
  const alias = reviewerAlias(email, config.key);
  const res = await fetch(config.url + "/auth/v1/token?grant_type=password", {
    method: "POST",
    headers: { apikey: config.key, "Content-Type": "application/json" },
    body: JSON.stringify({ email: alias, password }),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8000),
  });
  if (res.status === 400 || res.status === 422) return null;
  if (!res.ok) throw new Error("review unavailable");
  // 인증 토큰은 브라우저로 보내지 않는다. 관리자만 설정 가능한 승인 정보가 필수다.
  const { user } = await res.json();
  if (!user?.id || user.email !== alias || user.app_metadata?.finsight_reviewer !== true) return null;
  return { sub: "review:" + user.id, email, role: "user" as const };
}
