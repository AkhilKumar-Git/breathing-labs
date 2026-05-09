import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadSessionStats, recordSessionCompleted } from "@/lib/sessionStats";

describe("sessionStats", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("counts sessions and grows streak on consecutive local days", () => {
    vi.setSystemTime(new Date(2024, 4, 1, 14, 0, 0));
    recordSessionCompleted(true);
    expect(loadSessionStats()).toMatchObject({ totalSessions: 1, streak: 1 });

    vi.setSystemTime(new Date(2024, 4, 2, 10, 0, 0));
    recordSessionCompleted(true);
    expect(loadSessionStats()).toMatchObject({ totalSessions: 2, streak: 2 });
  });

  it("keeps streak value on multiple sessions the same day", () => {
    vi.setSystemTime(new Date(2024, 4, 5, 9, 0, 0));
    recordSessionCompleted(true);
    recordSessionCompleted(true);
    expect(loadSessionStats()).toMatchObject({ totalSessions: 2, streak: 1 });
  });

  it("resets streak after a gap of more than one day", () => {
    vi.setSystemTime(new Date(2024, 4, 1, 12, 0, 0));
    recordSessionCompleted(true);
    vi.setSystemTime(new Date(2024, 4, 3, 12, 0, 0));
    recordSessionCompleted(true);
    expect(loadSessionStats().streak).toBe(1);
  });

  it("does not persist when tracking is off", () => {
    vi.setSystemTime(new Date(2024, 4, 1, 12, 0, 0));
    recordSessionCompleted(false);
    expect(loadSessionStats().totalSessions).toBe(0);
  });
});
