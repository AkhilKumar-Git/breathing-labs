import { describe, expect, it } from "vitest";
import { formatClock, parseDurationMinutesParam } from "@/lib/durationParams";

describe("durationParams", () => {
  it("parses duration query", () => {
    expect(parseDurationMinutesParam(null)).toBe(0);
    expect(parseDurationMinutesParam("")).toBe(0);
    expect(parseDurationMinutesParam("3")).toBe(3);
    expect(parseDurationMinutesParam("99")).toBe(60);
    expect(parseDurationMinutesParam("nope")).toBe(0);
  });

  it("formats mm:ss", () => {
    expect(formatClock(0)).toBe("0:00");
    expect(formatClock(65)).toBe("1:05");
  });
});
