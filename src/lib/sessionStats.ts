export interface SessionStats {
  totalSessions: number;
  /** Local calendar day (YYYY-MM-DD) of last completed session. */
  lastSessionDay: string | null;
  /** Consecutive local days with at least one completed session. */
  streak: number;
}

const STATS_KEY = "breathing-labs-sessions-v1";

function defaultStats(): SessionStats {
  return { totalSessions: 0, lastSessionDay: null, streak: 0 };
}

function localCalendarDay(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function previousLocalDay(day: string): string {
  const [y, mo, da] = day.split("-").map(Number);
  const d = new Date(y, mo - 1, da);
  d.setDate(d.getDate() - 1);
  return localCalendarDay(d);
}

export function loadSessionStats(): SessionStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return defaultStats();
    const p = JSON.parse(raw) as Partial<SessionStats>;
    return {
      totalSessions: typeof p.totalSessions === "number" && p.totalSessions >= 0 ? p.totalSessions : 0,
      lastSessionDay: typeof p.lastSessionDay === "string" ? p.lastSessionDay : null,
      streak: typeof p.streak === "number" && p.streak >= 0 ? p.streak : 0,
    };
  } catch {
    return defaultStats();
  }
}

function saveSessionStats(s: SessionStats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

/** Call when a session completes (manual end or timer). No-op if tracking is off. */
export function recordSessionCompleted(trackEnabled: boolean): SessionStats {
  if (!trackEnabled) return loadSessionStats();
  const today = localCalendarDay(new Date());
  const prev = loadSessionStats();
  const last = prev.lastSessionDay;
  let streak = prev.streak;

  if (last === today) {
    streak = Math.max(1, streak);
  } else if (last === previousLocalDay(today)) {
    streak = (streak || 0) + 1;
  } else {
    streak = 1;
  }

  const next: SessionStats = {
    totalSessions: prev.totalSessions + 1,
    lastSessionDay: today,
    streak,
  };
  saveSessionStats(next);
  return next;
}

/** Whole days since last session day (0 if today or never). */
export function daysSinceLastSession(stats: SessionStats): number {
  if (!stats.lastSessionDay) return 999;
  const today = localCalendarDay(new Date());
  if (stats.lastSessionDay === today) return 0;
  const a = new Date(`${stats.lastSessionDay}T12:00:00`);
  const b = new Date(`${today}T12:00:00`);
  const diff = Math.floor((b.getTime() - a.getTime()) / (24 * 60 * 60 * 1000));
  return diff < 0 ? 0 : diff;
}
