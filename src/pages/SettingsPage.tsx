import { Link, useNavigate } from "react-router-dom";
import { useSettings } from "@/context/SettingsContext";

export function SettingsPage() {
  const navigate = useNavigate();
  const { settings, patchSettings } = useSettings();

  return (
    <div className="app-shell">
      <header className="app-header">
        <button type="button" className="ghost-link" onClick={() => navigate(-1)}>
          Back
        </button>
        <span className="app-title">Settings</span>
        <span style={{ width: 56 }} />
      </header>

      <p className="muted" style={{ marginTop: 0, marginBottom: 18 }}>
        Stored only in this browser — no sign-in.
      </p>

      <div className="settings-row">
        <span>Track sessions (local)</span>
        <button
          type="button"
          className={`toggle ${settings.trackSessions ? "on" : ""}`}
          onClick={() => patchSettings({ trackSessions: !settings.trackSessions })}
          aria-pressed={settings.trackSessions}
          aria-label="Toggle local session tracking"
        />
      </div>
      <p className="muted" style={{ marginTop: -4, marginBottom: 14 }}>
        Counts completed sessions and a day streak on this device only. See Journey for the scoreboard.
      </p>

      <div className="settings-row">
        <span>Haptics</span>
        <button
          type="button"
          className={`toggle ${settings.haptics ? "on" : ""}`}
          onClick={() => patchSettings({ haptics: !settings.haptics })}
          aria-pressed={settings.haptics}
          aria-label="Toggle haptics"
        />
      </div>

      <div className="settings-row">
        <span>Phase chime</span>
        <button
          type="button"
          className={`toggle ${settings.sound ? "on" : ""}`}
          onClick={() => patchSettings({ sound: !settings.sound })}
          aria-pressed={settings.sound}
          aria-label="Toggle sound cue"
        />
      </div>

      <div className="settings-row">
        <span>Light theme</span>
        <button
          type="button"
          className={`toggle ${settings.theme === "light" ? "on" : ""}`}
          onClick={() =>
            patchSettings({ theme: settings.theme === "light" ? "dark" : "light" })
          }
          aria-pressed={settings.theme === "light"}
          aria-label="Toggle light theme"
        />
      </div>

      <div className="stack" style={{ marginTop: 22 }}>
        <Link to="/journey" className="btn btn-secondary" style={{ textAlign: "center" }}>
          Open Journey
        </Link>
        <Link to="/resources" className="btn btn-secondary" style={{ textAlign: "center" }}>
          Crisis lines and privacy
        </Link>
      </div>
    </div>
  );
}
