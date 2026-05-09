export type UseCase = "emergency" | "stress" | "anxiety";

export type BreathPhase = "inhale" | "holdIn" | "exhale" | "holdOut";

export interface Technique {
  id: string;
  useCases: UseCase[];
  name: string;
  shortDescription: string;
  /** Seconds per phase in one cycle; 0 skips that phase. */
  inhale: number;
  holdIn: number;
  exhale: number;
  holdOut: number;
}

export interface FlatPhase {
  kind: BreathPhase;
  seconds: number;
}
