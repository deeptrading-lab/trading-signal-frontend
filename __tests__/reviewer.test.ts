import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "../proxy";
import { POST } from "@/app/api/auth/reviewer/route";
import { GET } from "@/app/api/auth/me/route";
import { SESSION_COOKIE_NAME } from "@/lib/auth/constants";
import { readSession } from "@/lib/auth/session";
import { reviewerAlias } from "@/lib/server/auth/reviewer";
import { REVIEW_TTL } from "@/lib/auth/reviewer";

const origin = "https://local.example";
const email = "guest@example.org";
const key = "test-only";
function login(source = origin) {
  return POST(new NextRequest(origin + "/api/auth/reviewer", {
    method: "POST", headers: { origin: source },
    body: new URLSearchParams({ email, password: "fixture" }),
  }));
}
function auth(approved: boolean) {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({
    user: { id: "id", email: reviewerAlias(email, key), app_metadata: { finsight_reviewer: approved },
      user_metadata: { finsight_reviewer: true, role: "admin" } },
  })));
}
describe("검토 계정", () => {
  beforeEach(() => {
    for (const name of ["GOOGLE_OAUTH_CLIENT_ID", "GOOGLE_OAUTH_CLIENT_SECRET",
      "GOOGLE_OAUTH_REDIRECT_URI", "APP_AUTH_SECRET", "SUPABASE_SERVICE_ROLE_KEY"]) vi.stubEnv(name, key);
    vi.stubEnv("SUPABASE_URL", origin);
    vi.stubEnv("SUPABASE_EGRESS_DISABLED", "0");
  });
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
  it("승인된 계정은 두 시간짜리 일반 등급 세션만 발급한다", async () => {
    auth(true);
    const res = await login();
    const cookie = res.cookies.get(SESSION_COOKIE_NAME)!;
    expect(cookie.httpOnly).toBe(true);
    expect(cookie.maxAge).toBe(REVIEW_TTL);
    expect(await readSession(cookie.value, Date.now() + REVIEW_TTL * 1000)).toBeNull();
    const req = (path: string, method = "GET") => new NextRequest(origin + path, {
      method, headers: { cookie: cookie.name + "=" + cookie.value },
    });
    expect(await (await GET(req("/api/auth/me"))).json()).toMatchObject({ role: "user", reviewer: true });
    for (const path of ["/", "/stock/005930", "/watchlist", "/swing", "/api/stock/chart", "/api/swing/screener"])
      expect((await proxy(req(path))).status).toBe(200);
    for (const path of ["/api/admin/approvals", "/api/paper-trading", "/api/market/analysis?refresh=1", "/api/new"])
      expect((await proxy(req(path))).status).toBe(403);
    expect((await proxy(req("/admin"))).status).toBe(307);
    expect((await proxy(req("/api/swing/note/005930", "POST"))).status).toBe(403);
  });
  it("사용자 메타데이터로는 승인할 수 없다", async () => {
    auth(false);
    expect((await login()).cookies.getAll()).toHaveLength(0);
  });
  it("로컬 자동매매 예외에서도 검토 계정은 자동매매 API를 사용할 수 없다", async () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VERCEL", undefined);
    vi.stubEnv("VERCEL_ENV", undefined);
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", undefined);
    auth(true);
    const cookie = (await login()).cookies.get(SESSION_COOKIE_NAME)!;
    const url = "http://localhost:3000/api/program-trading";
    const headers = { host: "localhost:3000", origin: "http://localhost:3000" };
    expect((await proxy(new NextRequest(url, { method: "POST", headers }))).status).toBe(200);
    for (const clientId of [key, undefined]) {
      vi.stubEnv("GOOGLE_OAUTH_CLIENT_ID", clientId);
      const response = await proxy(new NextRequest(url, {
        method: "POST",
        headers: { ...headers, cookie: `${cookie.name}=${cookie.value}` },
      }));
      expect(response.status).toBe(403);
    }
  });
  it("외부 사이트 폼은 인증 요청 전에 거절한다", async () => {
    auth(true);
    expect((await login("https://other.example")).cookies.getAll()).toHaveLength(0);
    expect(fetch).not.toHaveBeenCalled();
  });
  it("비밀번호 오류와 저장소 장애 모두 세션을 만들지 않는다", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(new Response(null, {status: 400})).mockRejectedValueOnce(new Error()));
    expect((await login()).cookies.getAll()).toHaveLength(0);
    expect((await login()).cookies.getAll()).toHaveLength(0);
  });
});
