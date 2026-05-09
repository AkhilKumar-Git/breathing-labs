const ONBOARDING_KEY = "breathing-labs-onboarding-v1";
const SETTINGS_KEY = "breathing-labs-settings-v1";

export interface AppSettings {
  haptics: boolean;
  sound: boolean;
  theme: "dark" | "light";
  /** When true, completed sessions update local streak/total only (still no cloud). */
  trackSessions: boolean;
}

const defaultSettings: AppSettings = {
  haptics: true,
  sound: false,
  theme: "dark",
  trackSessions: false,
};

export function getOnboardingDone(): boolean {
  try {
    return localStorage.getItem(ONBOARDING_KEY) === "1";
  } catch {
    return false;
  }
}

export function setOnboardingDone(): void {
  try {
    localStorage.setItem(ONBOARDING_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...defaultSettings };
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      haptics: typeof parsed.haptics === "boolean" ? parsed.haptics : defaultSettings.haptics,
      sound: typeof parsed.sound === "boolean" ? parsed.sound : defaultSettings.sound,
      theme: parsed.theme === "light" ? "light" : "dark",
      trackSessions:
        typeof parsed.trackSessions === "boolean" ? parsed.trackSessions : defaultSettings.trackSessions,
    };
  } catch {
    return { ...defaultSettings };
  }
}

export function saveSettings(s: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}
