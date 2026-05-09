# Breathing Labs

A small **web app** (React + Vite) that guides **timed breathing exercises** for three situations: **emergency spikes**, **stress**, and **anxiety**. Think of it like a **practice board for your breath**: you pick what kind of day you’re having, read a short safety reminder, choose a pattern, then follow an on-screen rhythm (inhale / hold / exhale counts) until you finish.

**Not medical care.** The app is for wellness practice only; onboarding says to call emergency services for real emergencies.

Everything is **stored in the browser** (localStorage): no account, no cloud. Mood after a session is **tap-and-dismiss only** — it isn’t saved.

---

## For Stitch / screen design

Use this section as a **screen checklist** and **copy reference** when you lay out flows in Stitch.

### Information architecture (high level)

1. First visit → **Onboarding** (must accept disclaimer).
2. **Home hub** → pick a **use case** (Emergency / Stress / Anxiety).
3. **Preflight** for that use case → safety + tips, then **Choose a technique**.
4. **Technique list** → pick one pattern → **Live session** (timer + visual).
5. **Session complete** → optional mood chips, then back to hub or another technique in the same lane.
6. **Settings** (from home header) → toggles only.

### Screen-by-screen

| Screen | Route (concept) | Purpose | Main UI elements |
|--------|-----------------|---------|------------------|
| **Onboarding** | `/onboarding` | Legal/safety disclaimer; gate the app | Title “Welcome”, body copy (what app does + “not medical care”), checkbox (“wellness practice only”), primary CTA **Enter the lab** (disabled until checked) |
| **Home hub** | `/` | Choose *why* you’re breathing today | App title **Breathing Labs**, link **Settings**, short prompt (“Pick the job site…”), **3 cards**: Emergency, Stress, Anxiety (each title + one-line blurb) |
| **Preflight** | `/:useCase/preflight` | Context + safety bullets before techniques | Back, **headline** (“Emergency lane” / “Stress lane” / “Anxiety lane”), 2 short paragraphs (bullets in copy), primary **Choose a technique**, secondary **Back to hub** |
| **Technique picker** | `/:useCase/techniques` | List patterns available for this use case | Back, title **Techniques**, hint “Tap one…”, **list rows** (technique name + short description), each row opens session |
| **Session (player)** | `/session/:techniqueId` | Guided breath cycle | Back, technique name (muted), **animated breath orb** (grows/shrinks by phase), **phase label** (e.g. “Breathe in”, “Hold”, “Breathe out”), **big countdown** (seconds left in phase), helper “Seconds left…” / “Paused”, **Pause/Resume**, **End session** |
| **Session done** | `/session/:techniqueId/done` | Close the loop; optional check-in | Title **Session complete**, reassurance (no account/cloud), heading **How do you feel now?**, **3 chips**: Calmer / Same / Still rough (any tap continues), optional **Same lane, other technique**, primary **Back to hub** |
| **Settings** | `/settings` | Local preferences | Back, title **Settings**, note “Stored only in this browser…”, **rows with toggles**: Haptics, Phase chime, Light theme |

### User flow (happy path)

```text
Onboarding (once) → Home → [Use case card] → Preflight → Technique list → Session → Session done → Home (or pick another technique)
Settings is reachable from Home anytime.
```

### Use cases (home cards)

| ID | Title | User-facing blurb (for card) |
|----|--------|------------------------------|
| `emergency` | Emergency | Fast downshift when everything hits at once. |
| `stress` | Stress | Unload after a heavy day — steady cycles. |
| `anxiety` | Anxiety | When the mind runs loops — longer, kinder exhales. |

### Techniques (content for picker + session header)

Each technique has **inhale / hold-in / exhale / hold-out** in **seconds** (0 = skip that phase). Mapped to use cases in code.

| Name | Short description (picker) | Typical use cases |
|------|------------------------------|-------------------|
| Box breathing | Equal four-count sides — steady, structural rhythm. | Emergency, Stress, Anxiety |
| Extended exhale | Longer exhale than inhale — lets the nervous system “settle.” | Stress, Anxiety |
| Coherent 5–5 | Smooth five in, five out — like an even load cycle. | Stress, Anxiety |
| 4-7-8 | Classic longer hold; skip if breath-holding feels uncomfortable. | Anxiety |
| Quick calm | Short inhale, brief hold, long exhale — fast downshift. | Emergency |

Session **phase labels** shown to the user: **Breathe in**, **Hold**, **Breathe out** (hold after exhale also “Hold”).

### Settings (persisted locally)

- **Haptics** — buzz on phase change (where supported).
- **Phase chime** — soft sound on phase change.
- **Light theme** — vs dark (default dark).

### Design notes for Stitch

- **Tone:** calm, direct, slightly **industrial / work-site** metaphor in places (“job site,” “lane,” “hub”) — keep that consistency if you extend copy.
- **Accessibility:** session uses `aria-live` on the breath area; phase changes may use **haptics** and optional **sound**.
- **Platform:** browser-based; treat as **mobile-first** if you design frames for phone width.

---

## Development

```bash
npm install
npm run dev
```

Build: `npm run build`
