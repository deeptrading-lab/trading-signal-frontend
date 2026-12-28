import { NextRequest, NextResponse } from "next/server";
import { authenticateReviewer } from "@/lib/server/auth/reviewer";
import { signIdentitySession } from "@/lib/auth/session";
import { buildSessionCookie } from "@/lib/auth/cookie";
import { REVIEW_TTL } from "@/lib/auth/reviewer";

export async function POST(request: NextRequest) {
  const redirect = (path: string) => NextResponse.redirect(new URL(path, request.url), {
    status: 303, headers: { "Cache-Control": "no-store" },
  });
  const denied = () => redirect("/login?error=review");
  const origin = request.headers.get("origin");
  // Next는 로컬 127.0.0.1 호스트를 localhost로 정규화한다.
  const local = process.env.NODE_ENV === "development" &&
    origin === "http://127.0.0.1:" + request.nextUrl.port && request.nextUrl.hostname === "localhost";
  if ((!local && origin !== request.nextUrl.origin) ||
      request.headers.get("content-type")?.split(";")[0] !== "application/x-www-form-urlencoded" ||
      Number(request.headers.get("content-length")) > 4096) return denied();
  try {
    const form = await request.formData();
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");
    if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 254 || !password || password.length > 128) return denied();
    const identity = await authenticateReviewer(email, password);
    if (!identity) return denied();
    const token = await signIdentitySession(identity, Date.now(), REVIEW_TTL);
    if (!token) return redirect("/login?error=unavailable");
    const response = redirect("/");
    const cookie = buildSessionCookie(token);
    response.cookies.set(cookie.name, cookie.value, { ...cookie.options, maxAge: REVIEW_TTL });
    return response;
  } catch {
    return redirect("/login?error=unavailable");
  }
}
