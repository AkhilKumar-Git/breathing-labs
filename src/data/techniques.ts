import type { Technique, UseCase } from "@/types";

export const TECHNIQUES: Technique[] = [
  {
    id: "box-4",
    useCases: ["emergency", "stress", "anxiety"],
    name: "Box breathing",
    shortDescription: "Equal four-count sides — steady, structural rhythm.",
    inhale: 4,
    holdIn: 4,
    exhale: 4,
    holdOut: 4,
  },
  {
    id: "extended-exhale",
    useCases: ["stress", "anxiety"],
    name: "Extended exhale",
    shortDescription: "Longer exhale than inhale — lets the nervous system “settle.”",
    inhale: 4,
    holdIn: 0,
    exhale: 6,
    holdOut: 0,
  },
  {
    id: "coherence-5-5",
    useCases: ["stress", "anxiety"],
    name: "Coherent 5–5",
    shortDescription: "Smooth five in, five out — like an even load cycle.",
    inhale: 5,
    holdIn: 0,
    exhale: 5,
    holdOut: 0,
  },
  {
    id: "four-seven-eight",
    useCases: ["anxiety"],
    name: "4-7-8",
    shortDescription: "Classic longer hold; skip if breath-holding feels uncomfortable.",
    inhale: 4,
    holdIn: 7,
    exhale: 8,
    holdOut: 0,
  },
  {
    id: "quick-calm",
    useCases: ["emergency"],
    name: "Quick calm",
    shortDescription: "Short inhale, brief hold, long exhale — fast downshift.",
    inhale: 4,
    holdIn: 2,
    exhale: 6,
    holdOut: 0,
  },
];

export function getTechnique(id: string): Technique | undefined {
  return TECHNIQUES.find((t) => t.id === id);
}

export function techniquesForUseCase(useCase: UseCase): Technique[] {
  return TECHNIQUES.filter((t) => t.useCases.includes(useCase));
}

export function isUseCase(s: string): s is UseCase {
  return s === "emergency" || s === "stress" || s === "anxiety";
}
