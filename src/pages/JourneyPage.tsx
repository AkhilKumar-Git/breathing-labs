import { Link, useNavigate } from "react-router-dom";
import { useSettings } from "@/context/SettingsContext";
import { daysSinceLastSession, loadSessionStats } from "@/lib/sessionStats";

export function JourneyPage() {
  const navigate = useNavigate();
  const { settings } = useSettings();
  const stats = loadSessionStats();
  const since = daysSinceLastSession(stats);

  return (
    <div className="app-shell">
      <header className="app-header">
        <button type="button" className="ghost-link" onClick={() => navigate(-1)}>
          Back
        </button>
        <span className="app-title">Journey</span>
        <span style={{ width: 56 }} />
      </header>

      {!settings.trackSessions ? (
        <>
          <p className="muted" style={{ marginTop: 0 }}>
            Tracking is off — like working without a tally board. Turn on{" "}
            <strong>Track sessions</strong> in Settings if you want a local streak and session
            count (still no cloud).
          </p>
          <Link to="/settings" className="btn btn-primary" style={{ marginTop: 16, textAlign: "center" }}>
            Go to settings
          </Link>
        </>
      ) : (
        <>
          <p className="muted" style={{ marginTop: 0 }}>
            Stored only on this device. Miss a day? Your streak resets — no villain speech, just a
            fresh start.
          </p>
          <div className="settings-row" style={{ marginTop: 16 }}>
            <span>Current streak (days)</span>
            <span style={{ fontSize: "1.25rem", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
              {stats.streak}
            </span>
          </div>
          <div className="settings-row">
            <span>Total sessions</span>
            <span style={{ fontSize: "1.25rem", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
              {stats.totalSessions}
            </span>
          </div>
          <div className="settings-row">
            <span>Last session (local day)</span>
            <span className="muted" style={{ fontWeight: 600, textAlign: "right" }}>
              {stats.lastSessionDay ?? "—"}
            </span>
          </div>
          {since >= 1 ? (
            <p className="muted" style={{ marginTop: 14 }}>
              {since === 1
                ? "It's been a day since your last session. One short round counts."
                : `It's been ${since} days — whenever you're ready, we're here.`}
            </p>
          ) : null}
        </>
      )}

      <div className="stack" style={{ marginTop: 28 }}>
        <Link to="/" className="btn btn-primary" style={{ textAlign: "center" }}>
          Back to hub
        </Link>
        <Link to="/resources#reminders" className="btn btn-secondary" style={{ textAlign: "center" }}>
          Reminder ideas
        </Link>
      </div>
    </div>
  );
}
