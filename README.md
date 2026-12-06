# workspace-memory-architect

> Point an AI agent at an empty folder and let it scaffold a **five-layer, on-demand memory and rule system**—zero context pollution, strict guardrails, and persistent progress across sessions and devices.

[中文说明 (README_ZH.md)](./README_ZH.md)

Tired of every new AI chat feeling like onboarding an amnesiac intern? Stuffing all your rules into one giant global prompt only causes context bloat, skill collisions, and cross-project bleed.

`workspace-memory-architect` gives you **three lightweight, modular Agent Skills** that work across Claude Code, Codex, Cursor, Copilot, and any `SKILL.md`-compatible agent:

1. **`workspace-init`** *(user-invoked)* — Scaffolds the five-layer skeleton (`Global Entry -> Project AGENTS.md -> memory/INDEX.md -> Role Cards -> Scene Cards + Progress Logs`) from an empty folder.
2. **`workspace-interview`** *(user-invoked)* — Interviews you with 5 focused questions before onboarding a new project, turning fuzzy ideas into a concrete Scene Card, Forbidden Zones, Acceptance Criteria, and Progress Log.
3. **`workspace-wrapup`** *(model- or user-invoked)* — Runs at the end of a session to verify no Forbidden Zones were touched and updates the project's Progress Log so you can switch computers or start a fresh chat without losing state.

## Why It Works

- **On-Demand Loading, Zero Bloat**: Your global `AGENTS.md` / `CLAUDE.md` only holds a ~10-line routing pointer. Unmatched ad-hoc chats load zero extra rules.
- **Rules vs. State Separation**: Static rules (`Role Cards` and `Scene Cards`) never mix with dynamic daily state (`Progress Logs`), so updating progress never corrupts your guardrails.
- **Safe Global Edits**: Always inspects existing global rule files and asks permission before modifying anything outside your workspace.

## Repository Structure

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

## Quick Start

### 1. Install

```bash
npx skills add kanbudaoma/workspace-memory-architect
```

Or copy the folders inside `skills/` directly into your agent's skills directory (e.g., `~/.claude/skills/` or `.skills/`).

### 2. Initialize & Use

1. **First-time setup**: Open a new chat in an empty workspace folder and run `/workspace-init` (or ask your agent to initialize the workspace with `workspace-init`).
2. **Add a project**: Run `/workspace-interview` and answer 5 quick questions about your project directory, forbidden files, and done criteria.
3. **End a session**: Ask your agent to wrap up (or let `workspace-wrapup` run) before closing so your `Progress Log` stays ready for the next session or device.

## License

[MIT](./LICENSE)
