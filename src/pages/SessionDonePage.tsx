import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getTechnique, isUseCase } from "@/data/techniques";

const moods = ["Calmer", "Same", "Still rough"] as const;

export function SessionDonePage() {
  const { techniqueId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const useCaseParam = searchParams.get("useCase") ?? "";
  const useCase = isUseCase(useCaseParam) ? useCaseParam : null;
  const technique = techniqueId ? getTechnique(techniqueId) : undefined;

  function finish() {
    navigate("/", { replace: true });
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-title">Session complete</span>
      </header>

      <p className="muted" style={{ marginTop: 0 }}>
        {technique ? `Nice work on ${technique.name}.` : "Session closed."} This check-in stays on
        your device only — no account, no cloud.
      </p>

      <h2 style={{ fontSize: "1rem", margin: "20px 0 10px" }}>How do you feel now?</h2>
      <div className="mood-chips" role="group" aria-label="Optional mood check-in">
        {moods.map((m) => (
          <button key={m} type="button" className="mood-chip" onClick={finish}>
            {m}
          </button>
        ))}
      </div>

      <div className="stack" style={{ marginTop: 28 }}>
        {useCase ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(`/${useCase}/techniques`)}
          >
            Same lane, other technique
          </button>
        ) : null}
        <button type="button" className="btn btn-primary" onClick={finish}>
          Back to hub
        </button>
      </div>
    </div>
  );
}
