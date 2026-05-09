import { Link, useNavigate } from "react-router-dom";

export function ResourcesPage() {
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <header className="app-header">
        <button type="button" className="ghost-link" onClick={() => navigate(-1)}>
          Back
        </button>
        <span className="app-title">Resources</span>
        <span style={{ width: 56 }} />
      </header>

      <p className="muted" style={{ marginTop: 0 }}>
        Straight talk: this app is a practice tool, not a doctor. For real emergencies, call the
        pros — like when Spider-Man calls the firefighters instead of webbing a gas leak shut.
      </p>

      <section id="crisis" className="stack" style={{ marginTop: 20 }}>
        <h2 style={{ fontSize: "1rem", margin: 0 }}>If you are in danger</h2>
        <div className="prose">
          <p>
            <strong>United States:</strong> call or text <strong>988</strong> (Suicide &amp; Crisis
            Lifeline) or <strong>911</strong> for immediate emergencies.
          </p>
          <p>
            Outside the U.S., search for your country&apos;s crisis line or go to the nearest
            emergency room.
          </p>
        </div>
      </section>

      <section id="terms" className="stack" style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: "1rem", margin: 0 }}>Terms (short)</h2>
        <div className="prose">
          <p>
            Provided as-is for personal wellness practice. No warranties; not medical, mental
            health, or emergency advice. Use at your own discretion.
          </p>
        </div>
      </section>

      <section id="privacy" className="stack" style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: "1rem", margin: 0 }}>Privacy (simple version)</h2>
        <div className="prose">
          <p>
            We don&apos;t run accounts for this app. Onboarding, settings, and optional session
            counts live in <strong>your browser only</strong> (localStorage). We don&apos;t sell
            that data because we don&apos;t have servers receiving it from this app.
          </p>
          <p>
            Your device and browser can still log history like any website. Mood chips after a
            session are tap-and-go — we don&apos;t store them.
          </p>
        </div>
      </section>

      <section id="reminders" className="stack" style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: "1rem", margin: 0 }}>Gentle reminders</h2>
        <div className="prose">
          <p>
            The web can&apos;t wake your phone like a calendar alarm when the tab is closed. What
            works well: add Breathing Labs to your home screen (install / PWA), then pair it with a
            daily phone alarm named &quot;Breath break&quot; — same idea as Peter setting a phone
            timer before patrol.
          </p>
          <p>
            If you turn on <strong>Track sessions</strong> in Settings, the home screen can nudge
            you after a quiet day — still only on your device.
          </p>
        </div>
      </section>

      <div className="stack" style={{ marginTop: 28 }}>
        <Link to="/settings" className="btn btn-secondary" style={{ textAlign: "center" }}>
          Open settings
        </Link>
        <Link to="/" className="btn btn-primary" style={{ textAlign: "center" }}>
          Back to hub
        </Link>
      </div>
    </div>
  );
}
