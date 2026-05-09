import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useSettings } from "@/context/SettingsContext";
import { daysSinceLastSession, loadSessionStats } from "@/lib/sessionStats";
import type { UseCase } from "@/types";

const filledIconStyle: CSSProperties = {
  fontVariationSettings: "'FILL' 1, 'wght' 300, 'GRAD' 0, 'opsz' 24",
};

const cases: {
  id: UseCase;
  title: string;
  blurb: string;
  icon: string;
  iconFill: boolean;
  cardClass: string;
  iconWrapClass: string;
  iconClass: string;
  glowClass: string;
}[] = [
  {
    id: "emergency",
    title: "Emergency",
    blurb: "Fast downshift to regain immediate control and lower heart rate.",
    icon: "warning",
    iconFill: true,
    cardClass:
      "border-error/20 hover:border-error/60 hover:shadow-[0_0_30px_rgba(255,180,171,0.15)]",
    iconWrapClass: "bg-error-container/20 border-error/30",
    iconClass: "text-error",
    glowClass: "from-error/5",
  },
  {
    id: "stress",
    title: "Stress",
    blurb: "Steady, rhythmic cycles to clear mental fog and reduce tension.",
    icon: "waves",
    iconFill: true,
    cardClass:
      "border-secondary/20 hover:border-secondary/60 hover:shadow-[0_0_30px_rgba(230,193,130,0.15)]",
    iconWrapClass: "bg-secondary-container/20 border-secondary/30",
    iconClass: "text-secondary",
    glowClass: "from-secondary/5",
  },
  {
    id: "anxiety",
    title: "Anxiety",
    blurb: "Longer exhales to soothe the nervous system and anchor the mind.",
    icon: "air",
    iconFill: true,
    cardClass:
      "border-primary/20 hover:border-primary/60 hover:shadow-[0_0_30px_rgba(190,198,227,0.15)]",
    iconWrapClass: "border-primary/30 bg-primary-container",
    iconClass: "text-primary",
    glowClass: "from-primary/5",
  },
];

export function HomePage() {
  const { settings } = useSettings();
  const stats = loadSessionStats();
  const showNudge =
    settings.trackSessions && stats.totalSessions > 0 && daysSinceLastSession(stats) >= 1;

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background font-sans text-on-background antialiased selection:bg-primary/30">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-primary-container/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-2xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-lg font-bold text-slate-100">
            <span className="material-symbols-outlined text-indigo-400">lens_blur</span>
            Breathing Labs
          </div>
          <div className="flex items-center gap-1 text-indigo-400 sm:gap-4">
            <Link
              to="/resources#reminders"
              className="rounded-full p-2 transition-colors duration-300 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-primary/50 active:scale-95 active:opacity-80"
              aria-label="Reminders and resources"
            >
              <span className="material-symbols-outlined">notifications</span>
            </Link>
            <Link
              to="/settings"
              className="rounded-full p-2 transition-colors duration-300 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-primary/50 active:scale-95 active:opacity-80"
              aria-label="Settings"
            >
              <span className="material-symbols-outlined">account_circle</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-grow flex-col items-center justify-center px-8 py-section-gap pb-32 md:pb-section-gap">
        <div
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center opacity-30 blur-[100px]"
          aria-hidden
        >
          <div className="h-96 w-96 rounded-full bg-tertiary-container mix-blend-screen" />
        </div>

        <div className="mx-auto mb-section-gap flex max-w-2xl flex-col gap-stack-gap text-center">
          <h1 className="text-4xl font-bold tracking-tight text-on-surface sm:text-[40px] sm:leading-[1.2] sm:tracking-[-0.02em]">
            Select your state
          </h1>
          <p className="text-base font-normal leading-relaxed text-on-surface-variant">
            Breathe deeply. We will guide you to a calmer center based on how you feel right now.
          </p>
        </div>

        {showNudge ? (
          <div className="mx-auto mb-8 w-full max-w-2xl rounded-xl border border-indigo-500/25 bg-indigo-500/10 px-5 py-4 text-left text-sm leading-relaxed text-indigo-100 shadow-[0_0_24px_rgba(99,102,241,0.12)]">
            <p className="m-0 font-medium text-indigo-50">Friendly check-in</p>
            <p className="mt-1 text-indigo-200/90">
              It&apos;s been a little while since your last session. Even one short round helps —
              like tightening one bolt before the whole line runs smoother.
            </p>
            <Link
              to="/stress/techniques"
              className="mt-3 inline-flex items-center justify-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-400"
            >
              Start a quick round
            </Link>
          </div>
        ) : null}

        <div className="grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {cases.map((c) => (
            <Link
              key={c.id}
              to={`/${c.id}/preflight`}
              className={`group relative flex min-h-[240px] w-full flex-col items-center justify-center overflow-hidden rounded-xl border bg-surface-container-low/80 p-8 text-left shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-2xl transition-all duration-500 ease-out hover:shadow-[0_4px_30px_rgba(0,0,0,0.15)] ${c.cardClass}`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-b ${c.glowClass} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />
              <div
                className={`relative mb-6 flex h-16 w-16 items-center justify-center rounded-full border transition-transform duration-500 group-hover:scale-110 ${c.iconWrapClass}`}
              >
                <span
                  className={`material-symbols-outlined text-3xl ${c.iconClass}`}
                  style={c.iconFill ? filledIconStyle : undefined}
                >
                  {c.icon}
                </span>
              </div>
              <h2 className="relative mb-2 text-2xl font-semibold leading-snug tracking-tight text-on-surface">
                {c.title}
              </h2>
              <p className="relative text-center text-base leading-relaxed text-on-surface-variant opacity-80 transition-opacity group-hover:opacity-100">
                {c.blurb}
              </p>
            </Link>
          ))}
        </div>
      </main>

      <nav className="fixed bottom-0 z-50 w-full rounded-t-2xl border-t border-white/10 bg-primary-container/80 shadow-[0_-4px_20px_rgba(0,0,0,0.4)] backdrop-blur-2xl md:hidden">
        <div className="flex w-full items-center justify-around px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3">
          <span className="flex flex-col items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 px-4 py-1 font-sans text-[10px] font-medium text-indigo-300 shadow-[0_0_10px_rgba(129,140,248,0.2)]">
            <span className="material-symbols-outlined mb-1 text-xl" style={filledIconStyle}>
              self_care
            </span>
            Sanctuary
          </span>
          <Link
            to="/journey"
            className="flex flex-col items-center justify-center px-4 py-1 font-sans text-[10px] font-medium text-slate-500 opacity-90 transition-colors hover:text-slate-300"
          >
            <span className="material-symbols-outlined mb-1 text-xl">insights</span>
            Journey
          </Link>
          <Link
            to="/settings"
            className="flex flex-col items-center justify-center px-4 py-1 font-sans text-[10px] font-medium text-slate-500 opacity-60 transition-all hover:text-slate-300"
          >
            <span className="material-symbols-outlined mb-1 text-xl">person</span>
            Profile
          </Link>
        </div>
      </nav>

      <footer className="mt-auto hidden w-full border-t border-white/5 bg-primary-container py-12 md:block">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-8 md:flex-row">
          <div className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-300">
            <span className="material-symbols-outlined text-indigo-400">lens_blur</span>
            Breathing Labs
          </div>
          <div className="flex flex-col items-center gap-6 md:flex-row">
            <nav className="flex flex-wrap justify-center gap-6 font-sans text-sm text-slate-500">
              <Link className="transition-colors hover:text-indigo-300" to="/resources#privacy">
                Privacy
              </Link>
              <Link className="transition-colors hover:text-indigo-300" to="/resources#terms">
                Terms
              </Link>
              <Link className="transition-colors hover:text-indigo-300" to="/resources#crisis">
                Help and crisis
              </Link>
            </nav>
            <p className="text-center font-sans text-sm text-slate-500 md:mt-0 md:text-left">
              © {new Date().getFullYear()} Breathing Labs. Breathe deep, stay present.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
