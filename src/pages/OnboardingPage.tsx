import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setOnboardingDone } from "@/lib/storage";

export function OnboardingPage() {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  function continueApp() {
    if (!agreed) return;
    setOnboardingDone();
    navigate("/", { replace: true });
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="app-title">Welcome</span>
      </header>

      <div className="prose stack" style={{ flex: 1 }}>
        <p>
          <strong>Breathing Labs</strong> helps you run short breathing drills for emergency spikes,
          everyday stress, and anxiety - like following a method statement on site, but for your
          nervous system.
        </p>
        <p>
          This is <strong>not</strong> medical care. If you might be having a medical emergency,
          contact local emergency services.
        </p>
        <label className="onboarding-check">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="onboarding-check-input"
          />
          <span>I understand this app is for wellness practice only.</span>
        </label>
      </div>

      <div className="stack">
        <button type="button" className="btn btn-primary" disabled={!agreed} onClick={continueApp}>
          Enter the lab
        </button>
      </div>
    </div>
  );
}
