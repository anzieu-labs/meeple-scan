import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BggError } from "@/lib/bgg/client";

import { recognizeCover } from "./cover";

const mocks = vi.hoisted(() => ({
  readGameNames: vi.fn(),
  searchBgg: vi.fn(),
  getGames: vi.fn(),
  searchNameIndex: vi.fn(),
  logPhoto: vi.fn(),
}));
vi.mock("next/server", () => ({ after: (task: () => unknown) => void task() }));
vi.mock("@/lib/gemini/client", () => ({ GeminiError: class extends Error {}, readGameNames: mocks.readGameNames }));
vi.mock("@/lib/bgg/client", () => ({ BggError: class extends Error {}, searchBgg: mocks.searchBgg }));
vi.mock("./games", () => ({ getGames: mocks.getGames }));
vi.mock("./name-index", () => ({ searchNameIndex: mocks.searchNameIndex }));
vi.mock("./photo-log", () => ({ logPhoto: mocks.logPhoto }));

const catalog = [
  { bggId: 13, name: "Catan" },
  { bggId: 230802, name: "Azul" },
  { bggId: 266192, name: "Wingspan" },
].map((g) => ({ ...g, type: "boardgame", usersRated: 10_000, alternateNames: [] }));
const idsOf = (query: string) => catalog.filter((g) => g.name.toLowerCase() === query).map((g) => g.bggId);
const never = () => new Promise<never>(() => {});

const start = () => {
  const shown: string[] = [];
  const result = recognizeCover(new ArrayBuffer(1), "image/jpeg", ({ game }) => void shown.push(game.name));
  return { shown, result };
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(AbortSignal, "timeout").mockImplementation((ms) => {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), ms);
    return controller.signal;
  });
  vi.spyOn(console, "error").mockImplementation(() => {});
  mocks.readGameNames.mockResolvedValue(catalog.map((g) => ({ printed: g.name, bgg: g.name })));
  mocks.searchBgg.mockImplementation(async (q: string) => idsOf(q).map((id) => ({ id })));
  mocks.searchNameIndex.mockImplementation(async (q: string) => idsOf(q).map((bggId) => ({ bggId })));
  mocks.getGames.mockImplementation(async (ids: number[]) => catalog.filter((g) => ids.includes(g.bggId)));
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.resetAllMocks();
});

describe("recognizeCover", () => {
  it("finds every game and logs the photo", async () => {
    const { shown, result } = start();
    expect(await result).toMatchObject({ status: "matched" });
    expect(shown).toEqual(["Catan", "Azul", "Wingspan"]);
    expect(mocks.logPhoto).toHaveBeenCalledOnce();
  });

  it("matches the games left with our index once BGG has used up its time", async () => {
    // From the second game on, BGG only stops when told to.
    mocks.searchBgg.mockImplementation((q: string, { signal }: { signal: AbortSignal }) =>
      q === "catan"
        ? Promise.resolve([{ id: 13 }])
        : new Promise((_, reject) => {
            const stop = () => reject(new BggError("out of time"));
            if (signal.aborted) stop();
            else signal.addEventListener("abort", stop);
          }),
    );
    const { shown, result } = start();
    await vi.advanceTimersByTimeAsync(34_000);
    expect(shown).toEqual(["Catan"]);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(await result).toMatchObject({ status: "matched" });
    expect(shown).toEqual(["Catan", "Azul", "Wingspan"]);
  });

  it("ends with the games found, and logs them, when something never answers", async () => {
    mocks.searchNameIndex.mockImplementation((q: string) => (q === "catan" ? Promise.resolve([{ bggId: 13 }]) : never()));
    const { result } = start();
    await vi.advanceTimersByTimeAsync(45_000);
    const cover = await result;
    expect(cover.status === "matched" && cover.games.map((g) => g.game.name)).toEqual(["Catan"]);
    expect(mocks.logPhoto).toHaveBeenCalledOnce();
  });

  it("counts Gemini's time, and says the lookup is unavailable when nothing was found in time", async () => {
    mocks.readGameNames.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve([{ printed: "Catan", bgg: "Catan" }]), 7_000)),
    );
    mocks.getGames.mockImplementation(never);
    const { result } = start();
    await vi.advanceTimersByTimeAsync(45_000);
    expect(await result).toEqual({ status: "unavailable", service: "bgg" });
  });
});
