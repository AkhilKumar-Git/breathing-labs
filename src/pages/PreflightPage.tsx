import { Link, useNavigate, useParams } from "react-router-dom";
import { isUseCase } from "@/data/techniques";
import type { UseCase } from "@/types";

const copy: Record<
  UseCase,
  { headline: string; bullets: string[] }
> = {
  emergency: {
    headline: "Emergency lane",
    bullets: [
      "Use big buttons and simple patterns. If you are unsafe or in medical distress, call emergency services first — this app is not a substitute.",
      "Pick one technique and stay with it for a few minutes. You can stop anytime.",
    ],
  },
  stress: {
    headline: "Stress lane",
    bullets: [
      "These drills lengthen the exhale or keep a steady rhythm — like pacing pours so nothing slumps.",
      "Find a tolerable posture: seated, standing, or leaning. No need to force deep breaths.",
    ],
  },
  anxiety: {
    headline: "Anxiety lane",
    bullets: [
      "Patterns here emphasize smooth, predictable timing. Skip any hold that feels uncomfortable.",
      "Pair with grounding: feet on the floor, shoulders unclenched.",
    ],
  },
};

export function PreflightPage() {
  const { useCase: raw } = useParams();
  const navigate = useNavigate();

  if (!raw || !isUseCase(raw)) {
    return (
      <div className="app-shell">
        <p className="muted">Unknown path.</p>
        <button type="button" className="btn btn-secondary" onClick={() => navigate("/")}>
          Home
        </button>
      </div>
    );
  }

  const useCase = raw;
  const c = copy[useCase];

  return (
    <div className="app-shell">
      <header className="app-header">
        <button type="button" className="ghost-link" onClick={() => navigate(-1)}>
          Back
        </button>
      </header>

      <h1 style={{ fontSize: "1.35rem", margin: "0 0 14px", letterSpacing: "-0.02em" }}>{c.headline}</h1>

      <div className="prose stack" style={{ flex: 1 }}>
        {c.bullets.map((b) => (
          <p key={b}>{b}</p>
        ))}
      </div>

      <div className="stack">
        <Link to={`/${useCase}/techniques`} className="btn btn-primary" style={{ textAlign: "center" }}>
          Choose a technique
        </Link>
        <Link to="/" className="btn btn-secondary" style={{ textAlign: "center" }}>
          Back to hub
        </Link>
      </div>
    </div>
  );
}
