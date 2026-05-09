import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getTechnique, isUseCase } from "@/data/techniques";
import { flattenTechnique, labelForPhase } from "@/lib/breathCycle";
import { playPhaseChime } from "@/lib/audioCue";
import { phaseChangeHaptic } from "@/lib/haptics";
import { useSettings } from "@/context/SettingsContext";
import type { FlatPhase } from "@/types";

type SessionState = { phaseIndex: number; remaining: number };

type SessionAction = { type: "tick" } | { type: "reset" };

function makeReducer(phases: FlatPhase[]) {
  return (s: SessionState, a: SessionAction): SessionState => {
    if (a.type === "reset") {
      if (phases.length === 0) return { phaseIndex: 0, remaining: 1 };
      return { phaseIndex: 0, remaining: phases[0].seconds };
    }
    if (phases.length === 0) return s;
    if (s.remaining > 1) return { ...s, remaining: s.remaining - 1 };
    const nextIdx = (s.phaseIndex + 1) % phases.length;
    return { phaseIndex: nextIdx, remaining: phases[nextIdx].seconds };
  };
}

export function SessionPage() {
  const { techniqueId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { settings } = useSettings();

  const technique = techniqueId ? getTechnique(techniqueId) : undefined;
  const useCaseParam = searchParams.get("useCase") ?? "";
  const useCase = isUseCase(useCaseParam) ? useCaseParam : null;

  const phases = useMemo(() => (technique ? flattenTechnique(technique) : []), [technique]);
  const reducer = useMemo(() => makeReducer(phases), [phases]);

  const [state, dispatch] = useReducer(reducer, { phaseIndex: 0, remaining: 1 });
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const lastCuedPhase = useRef(-1);

  useEffect(() => {
    lastCuedPhase.current = -1;
    dispatch({ type: "reset" });
  }, [phases]);

  useEffect(() => {
    if (phases.length === 0) return;
    if (lastCuedPhase.current === state.phaseIndex) return;
    const from = lastCuedPhase.current;
    lastCuedPhase.current = state.phaseIndex;
    if (from === -1) return;
    phaseChangeHaptic(settings.haptics);
    void playPhaseChime(settings.sound);
  }, [state.phaseIndex, phases.length, settings.haptics, settings.sound]);

  useEffect(() => {
    if (phases.length === 0) return;
    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      dispatch({ type: "tick" });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phases.length]);

  const stopSession = useCallback(() => {
    const q = useCase ? `?useCase=${useCase}` : "";
    if (techniqueId) navigate(`/session/${techniqueId}/done${q}`);
    else navigate("/");
  }, [navigate, techniqueId, useCase]);

  if (!technique || phases.length === 0) {
    return (
      <div className="app-shell">
        <p className="muted">Technique not found.</p>
        <Link to="/" className="btn btn-secondary" style={{ textAlign: "center" }}>
          Home
        </Link>
      </div>
    );
  }

  const phase = phases[state.phaseIndex];
  const phaseLabel = labelForPhase(phase.kind);

  return (
    <div className="app-shell" style={{ justifyContent: "space-between" }}>
      <header className="app-header">
        <button type="button" className="ghost-link" onClick={() => navigate(-1)}>
          Back
        </button>
        <span className="muted" style={{ fontSize: "0.85rem" }}>
          {technique.name}
        </span>
      </header>

      <div className="session-stage">
        <div className="breath-orb-wrap" aria-live="polite">
          <BreathOrb kind={phase.kind} seconds={phase.seconds} phaseKey={state.phaseIndex} />
        </div>
        <div className="phase-label">{phaseLabel}</div>
        <div className="count-big">{state.remaining}</div>
        <p className="muted" style={{ margin: 0 }}>
          {paused ? "Paused" : "Seconds left in this phase"}
        </p>
      </div>

      <div className="session-controls">
        <button type="button" className="btn btn-secondary" onClick={() => setPaused((p) => !p)}>
          {paused ? "Resume" : "Pause"}
        </button>
        <button type="button" className="btn btn-primary" onClick={stopSession}>
          End session
        </button>
      </div>
    </div>
  );
}

function BreathOrb({
  kind,
  seconds,
  phaseKey,
}: {
  kind: FlatPhase["kind"];
  seconds: number;
  phaseKey: number;
}) {
  const animClass =
    kind === "inhale"
      ? "breath-orb-anim-in"
      : kind === "exhale"
        ? "breath-orb-anim-out"
        : kind === "holdIn"
          ? "breath-orb-anim-hold-full"
          : "breath-orb-anim-hold-empty";

  return (
    <div
      key={phaseKey}
      className={`breath-orb ${animClass}`}
      style={{ animationDuration: `${seconds}s` }}
    />
  );
}
