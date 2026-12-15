import { NextRequest } from "next/server";
import { rename, writeFile } from "node:fs/promises";
import { afterEach, expect, it, vi } from "vitest";
import { accountPaperDirectories } from "@/lib/server/programTrading/sessionStorage";
import { GET, POST } from "../route";

vi.mock("@/lib/server/programTrading/accountIdentity", () => ({ readProgramAccount: () => "fixture-owner" }));
vi.mock("@/lib/server/programTrading/assetsStore", () => ({ readProgramAssets: async () => ({ amount: 10_000_000, source: "default", updatedAt: null }), saveProgramAssets: vi.fn() }));

vi.mock("@/lib/server/programTrading/tossPaper", async importOriginal => {
  const actual = await importOriginal<typeof import("@/lib/server/programTrading/tossPaper")>();
  return { ...actual, requireTossPaperConfig: vi.fn(), fetchPaperCandidates: vi.fn(async () => ({ ...actual.emptyPaperCandidates(), status: "empty", breadth: { total: 50, rising: 25 }, rankedAt: new Date().toISOString() })) };
});

vi.mock("node:fs/promises", () => ({
  mkdir: vi.fn(),
  readdir: vi.fn(async () => []),
  readFile: vi.fn(async () => { throw Object.assign(new Error("missing"), { code: "ENOENT" }); }),
  appendFile: vi.fn(),
  rename: vi.fn(),
  writeFile: vi.fn(),
}));

afterEach(() => {
  Reflect.deleteProperty(globalThis, "localTossPaperRuntime");
  Reflect.deleteProperty(globalThis, "localAccountPaperRuntimes");
  vi.clearAllMocks();
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

it("archives a completed local session and opens a fresh session ready to start again", async () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-11-09T09:20:00+09:00"));
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("VERCEL", "");
  vi.stubEnv("VERCEL_ENV", undefined);
  vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", undefined);
  vi.stubEnv("GOOGLE_OAUTH_CLIENT_ID", undefined);
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", undefined);
  vi.stubEnv("TOSS_CLIENT_ID", "fixture");
  vi.stubEnv("TOSS_CLIENT_SECRET", "fixture");

  const origin = "http://127.0.0.1:3000";
  const url = origin + "/api/program-trading";
  const send = (action: string) => POST(new NextRequest(url, {
    method: "POST",
    headers: { host: "127.0.0.1:3000", origin, "content-type": "application/json" },
    body: JSON.stringify({ action }),
  }));
  const get = await GET(new NextRequest(url, { headers: { host: "127.0.0.1:3000" } }));
  expect(get.status).toBe(200);
  expect(await get.json()).toMatchObject({ running: false, candidates: { status: "unavailable" } });

  const start = await send("start");
  expect(start.status).toBe(200);
  expect(await start.json()).toMatchObject({ running: true, lifecycle: { status: "running" }, cash: 10_000_000 });

  expect((await send("new-session")).status).toBe(409);
  const active = await GET(new NextRequest(url, { headers: { host: "127.0.0.1:3000" } }));
  expect(await active.json()).toMatchObject({ running: true });

  const stop = await send("flatten");
  expect(await stop.json()).toMatchObject({ running: false });
  await vi.advanceTimersByTimeAsync(1);
  expect(await (await GET(new NextRequest(url, { headers: { host: "127.0.0.1:3000" } }))).json()).toMatchObject({ lifecycle: { status: "completed" } });

  const fresh = await send("new-session");
  expect(fresh.status).toBe(200);
  const freshState = await fresh.json();
  expect(freshState).toMatchObject({ running: false, cash: 10_000_000, positions: [], trades: [] });
  expect(freshState.lifecycle).toBeUndefined();
  expect(writeFile).toHaveBeenCalledWith(expect.stringMatching(/toss-paper\/review\.json\.tmp$/), expect.stringContaining('"audit"'), { mode: 0o600 });
  const paths = accountPaperDirectories("fixture-owner");
  const archiveMoves = vi.mocked(rename).mock.calls.filter(([from]) => from === paths.directory);
  expect(archiveMoves).toEqual([[paths.directory, expect.stringContaining(paths.archiveDirectory)]]);

  expect((await send("new-session")).status).toBe(409);
  const restart = await send("start");
  expect(restart.status).toBe(200);
  expect(await restart.json()).toMatchObject({ running: true, lifecycle: { status: "running" }, cash: 10_000_000 });
});
