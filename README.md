# workspace-memory-architect

> Point an AI agent at an empty folder and let it scaffold a **five-layer, on-demand memory and rule system**—zero context pollution, strict guardrails, and persistent progress across sessions and devices.
>
> Current version: **v3.0.0** (2026-12-16) · See [CHANGELOG.md](./CHANGELOG.md)

[中文说明 (README_ZH.md)](./README_ZH.md)
![Runtime logic diagram](./docs/flow.png)

Tired of every new AI chat feeling like onboarding an amnesiac intern? Stuffing all your rules into one giant global prompt only causes context bloat, skill collisions, and cross-project bleed.

This repo now ships **one rule set**: the six `memory-*` skills.

> **December 2026 · v3.0.0 convergence note**: the repo used to also carry the earlier English lite set `workspace-init` / `workspace-interview` / `workspace-wrapup`, an early variant of the same idea with diverging rules. As of v3 there is one source of truth — the full `memory-*` set. The lite set is archived under `archive/en-lite-skills/` for historical reference only; do not install or maintain it. v3 also adds the zero-dependency `kit.mjs` helper (audit + template fill), single-source templates, the prompt checklist `docs/prompt-guide.md`, and the runtime diagram `docs/flow.*`.
> Don't install both sets. They disagree about where cards live (centralized `memory/scenes/` vs beside each project), so mixing them sends the agent to the wrong place.
>
> **Upgrading from v2**: remove the old `workspace-*` skills, then install the six `memory-*` skills. `memory-init` does not overwrite existing files in your library. See [CHANGELOG.md](./CHANGELOG.md) for the full list.

---

## The six skills

| skill | What it does | When it fires |
|---|---|---|
| `memory-init` | Scaffold from zero: dirs, templates, empty index, first role, global snippet | **User-invoked only** |
| `memory-scene` | Onboard a scene: 5 questions → scene card + progress + doorbell + index row | On "new scene" |
| `memory-role` | Create/edit a role card (identity / tone / defaults / limits, ≤3000 bytes) | On "new role" |
| `memory-wrapup` | Update progress only: locate scene → guardrail check → **edit `进度.md` only** → 3-line report | On "wrap up" |
| `memory-check` | 12-point audit, emits a findings table (read-only) | On "audit" |
| `memory-migrate` | 7-step migration checklist + 4 common failures | **User-invoked only** |

```text
skills/
├── memory-init/
│   ├── SKILL.md
│   └── assets/
│       ├── index-template.md
│       └── global-agents-snippet.md
├── memory-scene/
│   ├── SKILL.md
│   └── assets/            # scene-card / progress / doorbell templates (single copy)
├── memory-role/
│   ├── SKILL.md
│   └── assets/role-card-template.md
├── memory-wrapup/SKILL.md
├── memory-check/
│   ├── SKILL.md
│   └── scripts/kit.mjs    # audit + template fill, zero dependencies
├── memory-migrate/SKILL.md
docs/
├── prompt-guide.md        # how to prompt the agent (fill-in checklists)
└── flow.png / flow.html   # runtime logic diagram
archive/
└── en-lite-skills/        # old English lite set, kept for reference only — don't install
CHANGELOG.md               # release notes
```

Templates live in one place only. Fill them by script instead of copying by hand:

```bash
node <skills-root>/memory-check/scripts/kit.mjs fill <template> --set key=value ... --out <file>
node <skills-root>/memory-check/scripts/kit.mjs check <library-root>
```

`fill` fails on missing required keys; `check` reports problems one by one. The prompt checklists are in `docs/prompt-guide.md` (Chinese).

### Layout

```text
<library-root>/
├── 索引.md                 # the only place allowed to list scenes
├── 错误记录.md             # pitfalls, shared across scenes
├── 母版/                   # four templates
├── 角色/                   # reusable working styles
└── <per-scene folders>/

<some-scene-dir>/
├── AGENTS.md               # 3-line "doorbell": tells the agent to read the index
├── 场景卡·xxx.md           # scope / forbidden zones / workflow / how to verify (protected)
└── 进度.md                 # current state, next step (unprotected, updated on wrapup)
```

**Why cards travel with the project**: an agent resolves its project root as "nearest ancestor containing `.git`, else cwd", and only auto-reads `AGENTS.md` files along that path. Put the doorbell at the scene root and the agent is pointed at the index the moment it enters. Centralized cards have no trigger point when you `cd` into a scene directory.

### Three invariants

- **The global rules file never lists scenes** — such a list is guaranteed to go stale. The global file only says "read the index first".
- **Scene cards never record current state** — do that and the card becomes a daily-churn file, which instantly voids its protection. State lives only in `进度.md`.
- **Role cards never mention project details** — one directory or client name and that role is welded to a single scene and can never be reused.

### Why init and migrate are user-invoked only

`memory-init` and `memory-migrate` both touch files **outside the library**: rewriting the global `AGENTS.md`, bulk path replacement, copying whole trees. The agent should never decide on its own that now is the moment. The other four only edit files inside the library, each with an explicit "this file and no other" constraint, so model-initiated timing is safe.

---

## Install

### Option A: npx

```bash
npx skills add kanbudaoma/workspace-memory-architect
```

### Option B: copy manually

Copy the six `memory-*` folders under `skills/` into your agent's skills directory:

| Tool | Directory |
|---|---|
| DSH | `~/.dsh/skills/` |
| Claude Code | `~/.claude/skills/` |
| Project-scoped | `<project-root>/.dsh/skills/` or `<project-root>/.agents/skills/` |

The loader only scans one level deep: `<skills-root>/<name>/SKILL.md`. **Nesting is not supported.** The folder name should match the `name` field in `SKILL.md`'s frontmatter.

### Verify

Open a fresh session and ask "what memory-related skills do you have", or just say a trigger word and see whether the workflow fires.

---

## License

[MIT](./LICENSE)
