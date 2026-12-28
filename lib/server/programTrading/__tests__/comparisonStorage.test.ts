import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import { getLocalPaperRuntime } from "../localPaperRuntime";
import { accountPaperDirectories, loadPaperReviews } from "../sessionStorage";
import { saveProgramAssets } from "../assetsStore";
import { emptyPaperCandidates, fetchPaperCandidates, fetchPaperPrices } from "../tossPaper";
import { fetchCandlesPage } from "@/lib/api/toss/candles";
import { parseJournal } from "../journal";

vi.mock("@/lib/api/toss/candles", () => ({
  fetchCandlesPage: vi.fn(async (_symbol, _interval, { before, count }) => ({
    candles: [{ timestamp: new Date(Date.parse(before) - 120000).toISOString(), openPrice: "100000", highPrice: count === 10 ? "999999" : "104000", lowPrice: "98000" }],
  })),
}));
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

it("네 원장·주간 결과를 실제 파일에 남기고 A 자산만 한 번 이월하며 복구·보관한다", async () => {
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
        ticks: [{ at: Date.now(), price: 100000, volume: 10 }], baselineAt: Date.now() - 60_000, baselinePrice: 99_000, currentAt: Date.now(), currentPrice: 100_000,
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
    expect(fetchCandlesPage).toHaveBeenCalledTimes(4);
    expect(report.comparison.c.observations).toMatchObject([
      { minuteRange: { received: 1 }, peakPct: expect.closeTo(4), troughPct: expect.closeTo(-2), samples: 1, flow: { change3: 0 } },
      { minuteRange: { expected: 4, received: 1 }, peakPct: expect.closeTo(4), troughPct: expect.closeTo(-2), samples: 1, flow: { change3: 0 } },
    ]);
    expect(report.comparison.d).toMatchObject({ adjustedPct: 0, wins: 0, losses: 0 });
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
    expect(parseJournal(await restored.download("logs", "c")).filter(e => e.trade)).toHaveLength(4);
    expect(parseJournal(await restored.download("logs", "d")).map(e => e.track)).toEqual(["D", "D", "D"]);
    const shadow = parseJournal(await restored.download("logs", true));
    expect(shadow.filter(e => e.trade)).toHaveLength(2);
    expect(shadow.every(e => e.track === "B")).toBe(true);
    expect((await restored.snapshot()).comparison).toEqual(report.comparison);
    expect(await restored.run("new-session")).not.toHaveProperty("error");
    const history = await loadPaperReviews(undefined, { ...paths, includePerformance: true });
    expect(history.daily).toMatchObject([{ legacy: false, incomplete: false, a: { limitedPct: expect.closeTo(1.2207, 6) } }]);
    expect(history.weeks[0].four).toMatchObject({ sessions: 1, c: { wins: 1 }, d: { wins: 0 } });
    expect(history.weeks).toHaveLength(1);
    expect(history.weeks[0]).toMatchObject({ days: 1, a: { wins: 1 }, b: { losses: 1 } });
    expect(saveProgramAssets).toHaveBeenCalledTimes(1);
  } finally {
    await rm(root, { force: true, recursive: true });
  }
});

it("분봉 응답이 늦어도 청산·자산 이월·새 세션을 막지 않고 이전 복기만 보완한다", async () => {
  vi.useFakeTimers({ toFake: ["Date", "setInterval", "clearInterval"] });
  vi.stubEnv("PROGRAM_PAPER_RESULT_SYNC", "0");
  const now = Date.parse("2026-12-15T10:00:00+09:00");
  vi.setSystemTime(now);
  const root = await mkdtemp(join(tmpdir(), "program-range-"));
  const paths = { directory: join(root, "current"), archiveDirectory: join(root, "archive") };
  vi.mocked(accountPaperDirectories).mockReturnValue(paths);
  vi.mocked(fetchPaperCandidates).mockResolvedValue({
    ...emptyPaperCandidates(), status: "ready", rankedAt: new Date(now).toISOString(), breadth: { total: 50, rising: 25 },
    rows: [{ ticker: "005930", name: "삼성전자", price: 100_000, previousClose: 99_000, changePercent: 1,
      sources: ["volume"], volume: 2_000_000, rank: 3, entryConfirmation: {
        baselineAt: now - 60_000, baselinePrice: 99_000, currentAt: now, currentPrice: 100_000,
        buyVolume: 200, sellVolume: 100, sampleCount: 10, method: "tick-rule", isApproximation: true,
      } }],
  });
  vi.mocked(fetchPaperPrices).mockImplementation(async () => new Map([["005930", { price: 101_000, at: Date.now() }]]));
  let release!: () => void;
  vi.mocked(fetchCandlesPage).mockImplementationOnce(() => new Promise(resolve => {
    release = () => resolve({ candles: Array.from({ length: 4 }, (_, i) => ({
      timestamp: new Date(now + (i + 1) * 60_000).toISOString(), highPrice: "105000", lowPrice: "97000", closePrice: "101000",
    })) });
  }));
  try {
    const runtime = await getLocalPaperRuntime("late");
    await runtime.run("start");
    await vi.waitFor(async () => expect((await runtime.snapshot()).positions).toHaveLength(1));
    vi.setSystemTime(now + 240_000);
    await runtime.run("flatten");
    await vi.waitFor(async () => expect((await runtime.snapshot()).assetSyncStatus).toBe("saved"));
    expect(fetchCandlesPage).toHaveBeenCalledTimes(1);
    expect(await runtime.run("new-session")).not.toHaveProperty("error");
    release();
    await vi.waitFor(async () => {
      const review = (await loadPaperReviews(undefined, paths)).review;
      expect(review?.comparison?.d?.exitExperiment).toMatchObject({
        status: "ready", results: { fixed1: { count: 1 }, fixed5: { count: 1 }, trailing: { count: 1 } },
      });
      expect(review?.comparison?.d?.observations?.[0]).toMatchObject({
        peakPct: expect.closeTo(5), troughPct: expect.closeTo(-3), exitPct: expect.closeTo(1),
      });
      const stored = await readFile(join(paths.archiveDirectory, (await loadPaperReviews(undefined, paths)).selectedId!, "state.json"), "utf8");
      expect(Object.keys(JSON.parse(stored).minuteRanges)).toHaveLength(1);
    });
    expect((await runtime.snapshot()).trades).toHaveLength(0);
    expect(saveProgramAssets).toHaveBeenCalledTimes(1);
  } finally {
    await rm(root, { force: true, recursive: true });
  }
});
