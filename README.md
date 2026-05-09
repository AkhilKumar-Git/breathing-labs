# Breathing Labs

**Guided breathing in the browser** — pick how you feel (emergency spike, stress, or anxiety), choose a pattern, then follow a simple on-screen rhythm. No account. No server storing your breaths. Think of it like **training your inner Spidey-sense**: the app gives you timing and cues; **you** still choose when to use it and when to call for real help.

> **Not medical care.** This is a wellness practice tool only. Real emergencies belong with **911** (or your local emergency number) and licensed professionals — with great calm comes great responsibility to know the difference.

---

## Why this repo exists

| If you are… | Start here |
|-------------|------------|
| **Someone who just cloned the repo** | [Quick start](#quick-start) → run `npm run dev` |
| **A designer (e.g. Stitch / Figma)** | [Screen map & copy](#for-designers-screen-map--copy) |
| **A developer joining the project** | [Stack & folder map](#tech-stack), then [Data lineage](#data-lineage-where-information-travels) |
| **Curious about privacy** | Everything meaningful stays in **your browser** unless you opt into local session counting — see the diagram below |

---

## Table of contents

1. [What you can do in the app](#what-you-can-do-in-the-app)
2. [Quick start](#quick-start)
3. [Data lineage (where information travels)](#data-lineage-where-information-travels)
4. [Routes](#routes)
5. [Local storage keys](#local-storage-keys)
6. [Tech stack](#tech-stack)
7. [Tests](#tests)
8. [Progressive Web App (PWA)](#progressive-web-app-pwa)
9. [For designers: screen map & copy](#for-designers-screen-map--copy)
10. [Recent updates](#recent-updates)

---

## What you can do in the app

- **Onboarding once** — short disclaimer; you check a box before entering.
- **Home** — three “lanes”: Emergency, Stress, Anxiety (each links to preflight → techniques).
- **Timed session** — animated breath orb, phase labels (Breathe in / Hold / Breathe out), optional **session length** from the technique picker.
- **Session complete** — optional mood chips (**not saved**); links back to hub or another technique in the same lane.
- **Settings** — haptics, phase chime, light/dark theme, and **Track sessions (local)** for a private streak and total count on this device only.
- **Journey** — read-only view of that local streak/count when tracking is on.
- **Resources** — crisis lines, privacy, terms, reminder ideas (static content in the app).

Typography: **IBM Plex Sans** (loaded from Google Fonts) for readable, calm UI copy.

---

## Quick start

```bash
npm install
npm run dev
```

| Command | What it does |
|---------|----------------|
| `npm run dev` | Local dev server (Vite) |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm test` | Run Vitest unit tests |

---

## Data lineage (where information travels)

**Simple version:** The breathing patterns are **baked into the code** (like a printed playbook). Your **choices** (settings, “I finished onboarding”) are **saved in the browser’s little notebook** (`localStorage`). A finished session can **optionally** add one tick to a **local scoreboard** — still no cloud, no login.

**Technical version:** See the diagram — static modules, URL state, React pages, and persistence.

```mermaid
flowchart TB
  subgraph Ship["Ships with the app (source code)"]
    TECH["src/data/techniques.ts<br/>TECHNIQUES + lookups"]
    DUR["src/lib/durationParams.ts<br/>SESSION_DURATION_CHOICES"]
    TYPES["src/types.ts<br/>Technique, UseCase, FlatPhase"]
  end

  subgraph Url["URL & navigation"]
    PARAMS["Route + query<br/>techniqueId, useCase,<br/>durationMinutes"]
  end

  subgraph Session["Session runtime"]
    FLAT["src/lib/breathCycle.ts<br/>flattenTechnique, labels"]
    SP["SessionPage<br/>timer, orb, pause/end"]
    DONE["SessionDonePage<br/>mood chips (ephemeral)"]
  end

  subgraph Persist["Browser persistence"]
    LS_ONB["localStorage<br/>onboarding flag"]
    LS_SET["localStorage<br/>settings JSON"]
    LS_STATS["localStorage<br/>session stats"]
    SS_ONCE["sessionStorage<br/>dedupe keys per session"]
  end

  subgraph Read["Readers"]
    CTX["SettingsContext<br/>load/save settings"]
    JOUR["JourneyPage + Home nudge<br/>read stats"]
  end

  TECH --> TYPES
  TYPES --> FLAT
  TECH --> SP
  PARAMS --> SP
  DUR --> PARAMS
  FLAT --> SP
  CTX --> LS_SET
  CTX --> SP
  SP -->|"navigate + recordKey in location.state"| DONE
  DONE --> SS_ONCE
  DONE -->|"recordSessionCompleted if trackSessions"| LS_STATS
  LS_SET -.->|"trackSessions gate"| DONE
  LS_STATS --> JOUR
  LS_SET --> JOUR
  LS_ONB --> RequireOnboarding["RequireOnboarding gate"]
```

**Legend**

- **Solid arrows** — data or control flow at runtime.
- **Dotted** — settings gate whether completion updates stats.

Mood chips on the done screen are **tap-and-dismiss only**; they are **not** written to storage.

---

## Routes

| Path | Purpose |
|------|---------|
| `/onboarding` | Disclaimer; sets onboarding flag when completed |
| `/` | Home hub (use-case cards) |
| `/:useCase/preflight` | `emergency` \| `stress` \| `anxiety` — context before techniques |
| `/:useCase/techniques` | Picker + optional duration |
| `/session/:techniqueId` | Live session (`?useCase=…`, `?durationMinutes=…` optional) |
| `/session/:techniqueId/done` | Completion; optional stats bump |
| `/settings` | Toggles + links to Journey / Resources |
| `/journey` | Local streak / totals (if tracking enabled) |
| `/resources` | Static help / legal / reminders content |
| `*` | Redirects to `/` |

Onboarding is enforced by `RequireOnboarding` for all routes except `/onboarding`.

---

## Local storage keys

| Key | Written by | Contents |
|-----|------------|----------|
| `breathing-labs-onboarding-v1` | Onboarding flow | `"1"` when the user has accepted the disclaimer |
| `breathing-labs-settings-v1` | `src/lib/storage.ts` via `SettingsContext` | `haptics`, `sound`, `theme`, `trackSessions` |
| `breathing-labs-sessions-v1` | `src/lib/sessionStats.ts` | `totalSessions`, `lastSessionDay`, `streak` (local calendar days) |

**sessionStorage:** keys prefixed `bl-sess-record-` prevent double-counting if the done page effect runs more than once for the same completed session.

---

## Tech stack

- **React 19** + **TypeScript**
- **Vite 6** + **React Router 7**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **vitest** + **jsdom** for unit tests
- **vite-plugin-pwa** — installable PWA (see below)

Path alias: `@/` → `src/`.

---

## Tests

```bash
npm test
```

Tests live under `src/lib/__tests__/` (breath cycle math, duration parsing, session stats).

---

## Progressive Web App (PWA)

`vite-plugin-pwa` registers a service worker, **auto-update** behavior, and a **Web App Manifest** (`Breathing Labs` / short name `Breathe`). Icons use `public/pwa-icon.svg`. Good for “add to home screen” on phones — your pocket lab, offline-friendly once cached.

---

## For designers: screen map & copy

Use this as a **screen checklist** and **copy reference** when laying out flows.

### Information architecture

1. First visit → **Onboarding** (must accept disclaimer).
2. **Home hub** → pick a **use case** (Emergency / Stress / Anxiety).
3. **Preflight** → safety + tips → **Choose a technique**.
4. **Technique list** → optional **run length**, then pick a pattern → **Live session**.
5. **Session complete** → optional mood chips (not stored), then hub or another technique in the same lane.
6. **Settings** — toggles + Journey + Resources links.
7. **Journey** — local stats when tracking is on.
8. **Resources** — crisis, privacy, terms, reminder ideas.

### Screen-by-screen

| Screen | Route | Purpose | Main UI elements |
|--------|-------|---------|------------------|
| **Onboarding** | `/onboarding` | Legal/safety disclaimer; gate the app | Title “Welcome”, body copy, checkbox (“wellness practice only”), primary **Enter the lab** (disabled until checked) |
| **Home hub** | `/` | Choose *why* you’re breathing today | Title **Breathing Labs**, reminders + settings icons, headline **Select your state**, **3 cards**: Emergency, Stress, Anxiety |
| **Preflight** | `/:useCase/preflight` | Context + safety before techniques | Back, lane headline, copy, **Choose a technique**, **Back to hub** |
| **Technique picker** | `/:useCase/techniques` | List patterns + optional timer | Back, **Techniques**, duration chips, list rows → session |
| **Session** | `/session/:techniqueId` | Guided breath cycle | Back, technique name (muted), **breath orb**, **phase label**, **countdown**, Pause/Resume, **End session** |
| **Session done** | `/session/:techniqueId/done` | Close the loop | **Session complete**, mood chips, optional **Same lane, other technique**, **Back to hub** |
| **Settings** | `/settings` | Local preferences | **Track sessions**, Haptics, Phase chime, Light theme; links **Journey**, **Resources** |
| **Journey** | `/journey` | Local streak / totals | Explainer, streak, total sessions, last day |
| **Resources** | `/resources` | Static support content | Sections for crisis, privacy, terms, reminders |

### User flow (happy path)

```text
Onboarding (once) → Home → [Use case] → Preflight → Techniques → Session → Session done → Home
Settings, Journey, and Resources are reachable from the shell anytime.
```

### Use cases (home cards)

| ID | Title | Card blurb (marketing-style) |
|----|--------|------------------------------|
| `emergency` | Emergency | Fast downshift when everything hits at once. |
| `stress` | Stress | Unload after a heavy day — steady cycles. |
| `anxiety` | Anxiety | When the mind runs loops — longer, kinder exhales. |

*(Home UI may use slightly different on-card copy than this table; treat `HomePage` as source of truth for production strings.)*

### Techniques (picker + session)

Each row is **seconds per phase** per cycle (`0` = skip). See `src/data/techniques.ts` for IDs and exact numbers.

| Name | Picker vibe | Use cases |
|------|-------------|-----------|
| Box breathing | Equal four-count sides — steady rhythm. | Emergency, Stress, Anxiety |
| Extended exhale | Longer exhale — settle the system. | Stress, Anxiety |
| Coherent 5–5 | Smooth five in, five out. | Stress, Anxiety |
| 4-7-8 | Classic longer hold; skip if uncomfortable. | Anxiety |
| Quick calm | Short in, brief hold, long exhale — fast downshift. | Emergency |

Phase labels in-session: **Breathe in**, **Hold**, **Breathe out** (hold after exhale is also **Hold**).

### Design notes

- **Tone:** calm, direct; some **industrial / job-site** metaphor in older copy paths (“lane,” “hub”) — keep consistency if you extend.
- **Accessibility:** `aria-live` on the breath area; optional haptics and sound on phase change.
- **Layout:** mobile-first; bottom nav on small screens for Journey / Settings.

---

## Recent updates

- **2026-05-09** — README rebuilt for a wider audience: table of contents, **Mermaid data lineage** diagram, Journey/Resources/track-sessions docs, PWA and test notes.
- **2026-05-09** — App typography uses **IBM Plex Sans** (Google Fonts) for calmer reading.
