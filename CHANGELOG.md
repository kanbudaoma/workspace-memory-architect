# Changelog

All notable changes to **workspace-memory-architect** are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/); versions use [SemVer](https://semver.org/).

## [v3.0.0] — 2026-12-16

v3 is the first release with **one canonical rule set**. The earlier English lite set (`workspace-init` / `workspace-interview` / `workspace-wrapup`) is archived; the Chinese full set `memory-*` is the only supported path, and the repo gains deterministic tooling so cards are filled and audited by script instead of by hand.

### Added
- **Six `memory-*` skills** under `skills/`: `memory-init`, `memory-migrate`, `memory-role`, `memory-scene`, `memory-wrapup`, `memory-check`.
- **`skills/memory-check/scripts/kit.mjs`** — zero-dependency (Node ≥ 18) helper with two commands:
  - `kit.mjs check <库根> [--skills dir]... [--global AGENTS.md] [--json]` — read-only 12-point audit (global file lists no scene names; index ↔ cards complete; no ghost index rows; scene card ≤ 8000 bytes; card points to `进度.md`; progress file exists; doorbell `AGENTS.md`/`CLAUDE.md` present; progress updated ≤ 92 days; role card has no drive paths, ≤ 3000 bytes, is assigned; referenced skills installed). Exit code `0` all pass, `1` problems found, `2` usage error.
  - `kit.mjs fill <template> --set key=value ... [--out file]` — deterministic template fill; missing required keys fail loudly with the key names; optional `{{key}}` lines are omitted when the key is not supplied.
- **Single-source templates**: scene card, progress, doorbell, role card, index and global snippet each live in exactly one place under `skills/`.
- **`docs/prompt-guide.md`** — Chinese prompt checklist for creating scenes/roles, wrapping up, and the agent-facing hard rules.
- **`docs/flow.html` + `docs/flow.png`** — runtime logic diagram (entry layer → routing → tool layer → invariants → what v3 automates).
- README (ZH/EN) now leads with the current version, links this changelog, and states the v2 → v3 upgrade path.

### Changed
- Repository now officially carries **one rule set**: the six `memory-*` skills.
- README (ZH/EN) updated for the converged layout, the `skills/` tree, the `kit.mjs` commands, and the docs folder.

### Deprecated / Archived
- `workspace-init`, `workspace-interview`, `workspace-wrapup` (English lite set) moved to `archive/en-lite-skills/`. They are kept for historical reference only and are **not** installed or maintained anymore.
- Do not install both sets: they make different assumptions about where cards live (centralized `memory/scenes/` vs beside each project) and mixing them makes the agent look in the wrong place.

### Upgrade notes (v2 → v3)
1. Remove the old `workspace-*` skills from your skills directory.
2. Install the six `memory-*` skills (npx or manual copy — see README “Install”).
3. Existing libraries are not rewritten: `memory-init` does not overwrite files that already exist in the library.
4. Optional: run `node <skills-root>/memory-check/scripts/kit.mjs check <库根>` to audit an existing library against the 12 checks.

## [v2.0.0] — 2026-12-06
- Previous public release: English lite set `workspace-init` / `workspace-interview` / `workspace-wrapup` and role/scene card templates.
