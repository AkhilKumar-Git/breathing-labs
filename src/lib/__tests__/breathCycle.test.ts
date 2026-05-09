import { describe, expect, it } from "vitest";
import { flattenTechnique, labelForPhase, totalCycleSeconds } from "@/lib/breathCycle";
import type { Technique } from "@/types";

const box: Technique = {
  id: "box-4",
  useCases: ["stress"],
  name: "Box",
  shortDescription: "",
  inhale: 4,
  holdIn: 4,
  exhale: 4,
  holdOut: 4,
};

describe("breathCycle", () => {
  it("flattens zero-second phases out", () => {
    const t: Technique = {
      id: "x",
      useCases: ["stress"],
      name: "x",
      shortDescription: "",
      inhale: 3,
      holdIn: 0,
      exhale: 5,
      holdOut: 0,
    };
    expect(flattenTechnique(t).map((p) => p.kind)).toEqual(["inhale", "exhale"]);
  });

  it("sums one cycle length", () => {
    expect(totalCycleSeconds(box)).toBe(16);
  });

  it("labels phases", () => {
    expect(labelForPhase("inhale")).toBe("Breathe in");
    expect(labelForPhase("holdOut")).toBe("Hold");
  });
});
