---
name: sync-readme-on-change
description: Requires updating README.md whenever other project files are edited in this repository. Use on every coding task in this repo, when changing source, config, assets, or docs outside README, or when the user asks to keep the readme in sync with the codebase.
disable-model-invocation: false
---

# Sync README on every project change

## Instructions

Whenever you **create, edit, move, or delete** any file in this project as part of the same task, you **must** also change **`README.md`** in that same response (same turn / same batch of edits).

**In scope (README must be touched if you touch these):**

- `src/`, `public/`, project root configs (`package.json`, `vite.config.ts`, `tsconfig.json`, `.gitignore`, env examples, etc.)
- Any `.md` file **other than** `README.md` (because changing another doc still counts as a project change)
- Tests, scripts, and tooling under the repo root

**Out of scope (do not force a README edit just for these):**

- `node_modules/` and other dependency trees
- Generated output you did not intentionally edit as source of truth (e.g. `dist/` from a local build) — but if you **commit** or **hand-edit** generated files on purpose, update `README.md` too

**What counts as “modified” `README.md`:**

- At minimum: a **visible** change (not whitespace-only). Prefer one of:
  - A short bullet under a **“Recent updates”** section (if missing, add the section near the end of the file), **or**
  - Adjust existing sections so they stay accurate (features, routes, scripts, env vars), **or**
  - One line noting the date and what moved (e.g. `Doc sync: 2026-05-09 — updated session copy in SessionPage`)

**If the only file you change is `README.md`:** you do **not** need an extra self-referential edit.

**Order of work:** after implementing the code/config change, **finish** by opening `README.md` and applying the doc sync so the user’s rule is satisfied in one pass.

## Limits (be honest with the user)

This skill trains **you (the agent)**. It does **not** run when a human edits files outside Cursor Agent, and it does **not** replace git hooks or CI. For machine-enforced “every save,” use **Cursor hooks** or a **pre-commit** script separately.

## Examples

**Example 1 — new component**

- You add `src/components/Foo.tsx`.
- You also append to `README.md` under “Recent updates”: `- Added Foo component for …`

**Example 2 — config only**

- You change `vite.config.ts`.
- You update the **Development** section in `README.md` if commands or behavior changed; otherwise add a one-line “Recent updates” bullet.

**Example 3 — delete a file**

- You remove an unused page under `src/pages/`.
- You remove or adjust any `README.md` references to that page and add a “Recent updates” bullet.
