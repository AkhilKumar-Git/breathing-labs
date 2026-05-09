import type { FlatPhase, Technique } from "@/types";

const order: Array<keyof Pick<Technique, "inhale" | "holdIn" | "exhale" | "holdOut">> = [
  "inhale",
  "holdIn",
  "exhale",
  "holdOut",
];

const phaseKind: Record<(typeof order)[number], FlatPhase["kind"]> = {
  inhale: "inhale",
  holdIn: "holdIn",
  exhale: "exhale",
  holdOut: "holdOut",
};

export function flattenTechnique(t: Technique): FlatPhase[] {
  const out: FlatPhase[] = [];
  for (const key of order) {
    const seconds = t[key];
    if (seconds > 0) {
      out.push({ kind: phaseKind[key], seconds });
    }
  }
  return out;
}

export function totalCycleSeconds(t: Technique): number {
  return flattenTechnique(t).reduce((sum, p) => sum + p.seconds, 0);
}

export function labelForPhase(kind: FlatPhase["kind"]): string {
  switch (kind) {
    case "inhale":
      return "Breathe in";
    case "holdIn":
      return "Hold";
    case "exhale":
      return "Breathe out";
    case "holdOut":
      return "Hold";
    default:
      return "Breathe";
  }
}
