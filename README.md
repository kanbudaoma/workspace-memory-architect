# workspace-memory-architect

> Point an AI agent at an empty folder and let it scaffold a **five-layer, on-demand memory and rule system**—zero context pollution, strict guardrails, and persistent progress across sessions and devices.

[中文说明 (README_ZH.md)](./README_ZH.md)

Tired of every new AI chat feeling like onboarding an amnesiac intern? Stuffing all your rules into one giant global prompt only causes context bloat, skill collisions, and cross-project bleed.

This repo ships **two independent skill sets** that solve the same problem. Pick one:

| | Lite (English, 3 skills) | Full (Chinese, 6 skills) |
|---|---|---|
| Best for | Fast start, simple layout | Long-term use, many projects, periodic audits, machine migration |
| Card layout | Centralized `memory/{INDEX,roles,scenes,progress}` | Distributed: index at library root, cards live beside each project |
| Covers | Init / interview / wrapup | Init / scene / role / wrapup / check / migrate |
| Project-dir coupling | Cards kept in `memory/` | Cards follow the project dir; a 3-line doorbell file points the agent at the index |

The two sets are independent. Install either or both — skill names don't collide.

---

## Lite: `workspace-init` / `workspace-interview` / `workspace-wrapup`

Works across Claude Code, Codex, Cursor, Copilot, and any `SKILL.md`-compatible agent.

1. **`workspace-init`** *(user-invoked)* — Scaffolds the five-layer skeleton (`Global Entry -> Project AGENTS.md -> memory/INDEX.md -> Role Cards -> Scene Cards + Progress Logs`) from an empty folder.
2. **`workspace-interview`** *(user-invoked)* — Interviews you with 5 focused questions before onboarding a new project, turning fuzzy ideas into a concrete Scene Card, Forbidden Zones, Acceptance Criteria, and Progress Log.
3. **`workspace-wrapup`** *(model- or user-invoked)* — Runs at the end of a session to verify no Forbidden Zones were touched and updates the project's Progress Log so you can switch computers or start a fresh chat without losing state.

```text
skills/
├── workspace-init/
│   ├── SKILL.md
│   └── assets/
│       ├── entry-agents.md
│       ├── global-agents-snippet.md
│       ├── index-table.md
│       ├── progress-log.md
│       ├── role-card.md
│       └── scene-card.md
├── workspace-interview/
│   └── SKILL.md
└── workspace-wrapup/
    └── SKILL.md
```

Daily three-step flow:

1. **Scaffold**: In an empty folder, run `/workspace-init`.
2. **Onboard a project**: Run `/workspace-interview` and answer 5 quick questions.
3. **Close out**: Run `workspace-wrapup` before ending the session.

---

## Full: `memory-*` six skills (Chinese)

Adds the three things that only hurt in the long run: **how to cultivate a reusable role**, **how to tell the system has quietly gone stale**, and **how to actually land it on a new machine**.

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
│       ├── global-agents-snippet.md
│       ├── scene-card-template.md
│       ├── role-card-template.md
│       ├── progress-template.md
│       └── doorbell-template.md
├── memory-scene/
│   ├── SKILL.md
│   └── assets/
├── memory-role/
│   ├── SKILL.md
│   └── assets/role-card-template.md
├── memory-wrapup/SKILL.md
├── memory-check/SKILL.md
└── memory-migrate/SKILL.md
```

### Layout difference

The key divergence from the Lite set: **cards are not centralized — they travel with each project directory.**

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

### Option A: npx (Lite)

```bash
npx skills add kanbudaoma/workspace-memory-architect
```

### Option B: copy manually (both sets)

Copy the folders you want from `skills/` into your agent's skills directory:

| Tool | Directory |
|---|---|
| DSH | `~/.dsh/skills/` |
| Claude Code | `~/.claude/skills/` |
| Project-scoped | `<project-root>/.dsh/skills/` or `<project-root>/.agents/skills/` |

The loader only scans one level deep: `<skills-root>/<name>/SKILL.md`. **Nesting is not supported.** The folder name should match the `name` field in `SKILL.md`'s frontmatter.

### Verify

Open a fresh session and ask "what memory-related skills do you have", or just say a trigger word and see whether the workflow loads.

---

## Can both sets coexist?

Yes — skill names don't overlap (`workspace-*` vs `memory-*`) and neither set's triggers fire the other.

But **don't use both sets on the same workspace**. They disagree about where cards live, so the agent will hunt in `memory/scenes/` one turn and in the scene root the next.

Pick one. Use it all the way through.

---

## License

[MIT](./LICENSE)
