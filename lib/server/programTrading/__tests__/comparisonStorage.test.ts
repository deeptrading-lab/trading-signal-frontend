import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import { getLocalPaperRuntime } from "../localPaperRuntime";
import { accountPaperDirectories, loadPaperReviews } from "../sessionStorage";
import { saveProgramAssets } from "../assetsStore";
import { emptyPaperCandidates, fetchPaperCandidates, fetchPaperPrices } from "../tossPaper";
import { parseJournal } from "../journal";

vi.mock("../sessionStorage", async original => ({
  ...await original<typeof import("../sessionStorage")>(), accountPaperDirectories: vi.fn(),
}));
vi.mock("../assetsStore", () => ({
  readProgramAssets: async () => ({ amount: 1_000_000 }), saveProgramAssets: vi.fn(),
}));
vi.mock("../tossPaper", async original => ({
  ...await original<typeof import("../tossPaper")>(),
  requireTossPaperConfig: vi.fn(), fetchPaperCandidates: vi.fn(), fetchPaperPrices: vi.fn(),
}));

afterEach(() => {
  Reflect.deleteProperty(globalThis, "localAccountPaperRuntimes");
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

it("두 원장·주간 결과를 실제 파일에 남기고 A 자산만 한 번 이월하며 복구·보관한다", async () => {
  vi.useFakeTimers({ toFake: ["Date", "setInterval", "clearInterval"] });
  vi.stubEnv("PROGRAM_PAPER_RESULT_SYNC", "0");
  const now = Date.parse("2026-12-15T10:00:00+09:00");
  vi.setSystemTime(now);
  const root = await mkdtemp(join(tmpdir(), "program-pair-"));
  const paths = { directory: join(root, "current"), archiveDirectory: join(root, "archive") };
  vi.mocked(accountPaperDirectories).mockReturnValue(paths);
  vi.mocked(fetchPaperCandidates).mockImplementation(async () => ({
    ...emptyPaperCandidates(), status: "ready", rankedAt: new Date().toISOString(), breadth: { total: 50, rising: 25 },
    rows: [{ ticker: "005930", name: "삼성전자", price: 100_000, previousClose: 99_000, changePercent: 1,
      sources: ["volume"], volume: 2_000_000, rank: 1, entryConfirmation: {
        baselineAt: Date.now() - 60_000, baselinePrice: 99_000, currentAt: Date.now(), currentPrice: 100_000,
        buyVolume: 200, sellVolume: 100, sampleCount: 10, method: "tick-rule", isApproximation: true,
      } }],
  }));
  vi.mocked(fetchPaperPrices)
    .mockImplementationOnce(async () => new Map([["005930", { price: 99_000, at: Date.now() }]]))
    .mockImplementationOnce(async () => new Map([["005930", { price: 103_000, at: Date.now() }]]));
  try {
    const runtime = await getLocalPaperRuntime("owner");
    await runtime.run("start");
    await vi.waitFor(async () => expect((await runtime.snapshot()).positions).toHaveLength(1));
    async function advance(time: number) {
      vi.setSystemTime(time - 1000);
      await vi.advanceTimersByTimeAsync(1000);
    }
    await advance(now + 300_000);
    await vi.waitFor(async () => expect((await runtime.snapshot()).challenger?.blockedTickers).toEqual(["005930"]));
    await advance(now + 301_000);
    await vi.waitFor(async () => expect((await runtime.snapshot()).trades).toHaveLength(3));
    await advance(now + 601_000);
    await vi.waitFor(async () => expect((await runtime.snapshot()).lifecycle?.stopCause).toBe("session-target"));
    expect(saveProgramAssets).not.toHaveBeenCalled();
    vi.setSystemTime(Date.parse("2026-12-15T15:30:00+09:00"));
    await vi.advanceTimersByTimeAsync(1000);
    await vi.waitFor(() => expect(saveProgramAssets).toHaveBeenCalledTimes(1));
    expect(saveProgramAssets).toHaveBeenCalledWith("owner", 1_017_000, expect.anything());
    expect((await runtime.snapshot()).lastError).toBeNull();
    const report = JSON.parse(await runtime.download("review"));
    expect(report.audit.issues).toEqual([]);
    expect(report.comparison.exclusion).toBeUndefined();
    expect(report.comparison.a).toMatchObject({ wins: 1, losses: 1, returnPct: expect.closeTo(1.7, 6), adjustedPct: expect.closeTo(1.2207, 6) });
    expect(report.comparison.b).toMatchObject({ wins: 0, losses: 1, returnPct: -1, adjustedPct: expect.closeTo(-1.2475, 6) });
    await vi.waitFor(async () => {
      const snapshot = JSON.parse(await readFile(join(paths.directory, "state.json"), "utf8"));
      expect(snapshot.assetSyncStatus).toBe("saved");
    });
    vi.clearAllTimers();
    Reflect.deleteProperty(globalThis, "localAccountPaperRuntimes");
    const restored = await getLocalPaperRuntime("owner");
    expect(parseJournal(await restored.download("logs")).filter(e => e.trade)).toHaveLength(4);
    const shadow = parseJournal(await restored.download("logs", true));
    expect(shadow.filter(e => e.trade)).toHaveLength(2);
    expect(shadow.every(e => e.track === "B")).toBe(true);
    expect((await restored.snapshot()).comparison).toEqual(report.comparison);
    expect(await restored.run("new-session")).not.toHaveProperty("error");
    const history = await loadPaperReviews(undefined, { ...paths, includePerformance: true });
    expect(history.weeks).toHaveLength(1);
    expect(history.weeks[0]).toMatchObject({ days: 1, a: { wins: 1 }, b: { losses: 1 } });
    expect(saveProgramAssets).toHaveBeenCalledTimes(1);
  } finally {
    await rm(root, { force: true, recursive: true });
  }
});
