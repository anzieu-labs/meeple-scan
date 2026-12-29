import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { BggError, searchBgg } from "./client";

const FOUND = `<items><item type="boardgame" id="13"><name type="primary" value="Catan"/></item></items>`;

/** A request BGG never answers: it only ends when its signal aborts, like the real `fetch`. */
const stalled = (_url: unknown, init?: RequestInit) =>
  new Promise<Response>((_, reject) => {
    const signal = init!.signal!;
    if (signal.aborted) return reject(signal.reason);
    signal.addEventListener("abort", () => reject(signal.reason));
  });
const answer = (body: string, status = 200) => async () => new Response(body, { status });
const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.useFakeTimers();
  // The real one doesn't follow fake timers.
  vi.spyOn(AbortSignal, "timeout").mockImplementation((ms) => {
    const controller = new AbortController();
    setTimeout(() => controller.abort(new DOMException("timed out", "TimeoutError")), ms);
    return controller.signal;
  });
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("BGG_API_TOKEN", "token");
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  fetchMock.mockReset();
});

describe("BGG requests", () => {
  it("tries again when a request gets no answer", async () => {
    fetchMock.mockImplementationOnce(stalled).mockImplementationOnce(answer(FOUND));
    const hits = searchBgg("catan");
    await vi.advanceTimersByTimeAsync(9_000);
    expect((await hits).map((h) => h.id)).toEqual([13]);
  });

  it("gives up with a BggError after two requests without an answer", async () => {
    fetchMock.mockImplementation(stalled);
    const failure = searchBgg("catan").catch((error: unknown) => error);
    await vi.advanceTimersByTimeAsync(17_000);
    expect(await failure).toBeInstanceOf(BggError);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("still waits and retries when BGG throttles", async () => {
    fetchMock.mockImplementationOnce(answer("", 429)).mockImplementationOnce(answer("", 202)).mockImplementationOnce(answer(FOUND));
    const hits = searchBgg("catan");
    await vi.advanceTimersByTimeAsync(3_000);
    expect(await hits).toHaveLength(1);
  });

  it.each([
    ["during a request", stalled],
    ["between two tries", answer("", 429)],
  ])("stops at once when the caller runs out of time %s", async (_, reply) => {
    fetchMock.mockImplementationOnce(reply).mockImplementation(stalled);
    const controller = new AbortController();
    const failure = searchBgg("catan", { signal: controller.signal }).catch((error: unknown) => error);
    await vi.advanceTimersByTimeAsync(500);
    controller.abort();
    await vi.advanceTimersByTimeAsync(0);
    expect(await failure).toBeInstanceOf(BggError);
  });
});
