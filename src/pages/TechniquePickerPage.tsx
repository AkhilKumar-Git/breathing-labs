import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { isUseCase, techniquesForUseCase } from "@/data/techniques";
import { SESSION_DURATION_CHOICES } from "@/lib/durationParams";

export function TechniquePickerPage() {
  const { useCase: raw } = useParams();
  const navigate = useNavigate();
  const [durationMinutes, setDurationMinutes] = useState(0);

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
      <p className="muted" style={{ marginTop: 0, marginBottom: 14 }}>
        Pick how long you want this run (like setting a timer on a machine), then tap a pattern.
      </p>

      <div
        className="mood-chips"
        role="group"
        aria-label="Session length"
        style={{ marginBottom: 18 }}
      >
        {SESSION_DURATION_CHOICES.map(({ label, minutes }) => (
          <button
            key={minutes}
            type="button"
            className={`mood-chip${durationMinutes === minutes ? " mood-chip-selected" : ""}`}
            aria-pressed={durationMinutes === minutes}
            onClick={() => setDurationMinutes(minutes)}
          >
            {label}
          </button>
        ))}
      </div>

      <div>
        {list.map((t) => {
          const qs = new URLSearchParams({ useCase: raw });
          if (durationMinutes > 0) qs.set("durationMinutes", String(durationMinutes));
          return (
            <Link key={t.id} to={`/session/${t.id}?${qs.toString()}`} className="tech-row">
              <h3>{t.name}</h3>
              <p>{t.shortDescription}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
