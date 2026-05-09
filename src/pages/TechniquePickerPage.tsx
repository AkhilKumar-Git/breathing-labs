import { Link, useNavigate, useParams } from "react-router-dom";
import { isUseCase, techniquesForUseCase } from "@/data/techniques";

export function TechniquePickerPage() {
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

  const list = techniquesForUseCase(raw);

  return (
    <div className="app-shell">
      <header className="app-header">
        <button type="button" className="ghost-link" onClick={() => navigate(-1)}>
          Back
        </button>
      </header>

      <h1 style={{ fontSize: "1.25rem", margin: "0 0 6px", letterSpacing: "-0.02em" }}>Techniques</h1>
      <p className="muted" style={{ marginTop: 0, marginBottom: 18 }}>
        Tap one to open the session player.
      </p>

      <div>
        {list.map((t) => (
          <Link
            key={t.id}
            to={`/session/${t.id}?useCase=${raw}`}
            className="tech-row"
          >
            <h3>{t.name}</h3>
            <p>{t.shortDescription}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
