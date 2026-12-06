---
name: workspace-memory-architect
description: Scaffold and maintain a five-layer on-demand workspace memory and rule system (Global Entry - Project Entry AGENTS.md - Index Table - Role Cards - Scene Cards and Progress Logs) from an empty directory. Use when the user asks to set up a persistent AI workspace, stop repeating context across new chats, prevent prompt bloat or rule pollution across projects, organize Skills and Agents with an index table, or build the "AI Chief Engineer" (AI总工) workflow.
---

# workspace-memory-architect

Build a lightweight, on-demand workspace memory and rule architecture so every new AI session starts with the exact rules, role, skills, forbidden zones, and progress for the active project, without polluting general or unrelated conversations.

## When to Use

- The user wants to turn an empty folder into a structured, persistent AI workspace.
- The user complains that new AI chats lose context, repeat instructions, or mix rules across projects.
- The user has too many Skills or Agents and wants an index-driven routing layer to prevent rule bloat and skill conflicts.
- The user asks to act as an "AI Chief Engineer" (AI总工) or build the `AGENTS.md` + Index + Role + Scene + Progress system.

## Core Design Principles

- **Zero Context Pollution**: Keep the global entry file minimal. Only load role cards, scene cards, progress logs, and designated skills when the current directory or file matches an entry in the Index Table.
- **Strict Separation of Concerns**: Never mix global environment rules with project names. Never mix reusable Role Cards (how to work) with Scene Cards (what to work on and what not to touch). Never mix static Scene Cards (rules) with dynamic Progress Logs (daily state).
- **Safe Global Edits**: Never blindly overwrite an existing global rule file. Inspect it first, ask for permission before writing outside the working directory, and append only the index-routing block.

## Workflow

### Step 1: Detect Environment and Confirm Global Target

1. Identify which AI tool or harness the user is running so you target the right global rule file:
   - DSH / Codex / generic `AGENTS.md` tools: `~/.dsh/AGENTS.md` (or `~/.codex/AGENTS.md`)
   - Claude Code: `~/.claude/CLAUDE.md`
   - Cursor or project-only setups: ask the user where their global rules live.
2. Check if the target global file already exists. If it does, read it first so you can merge rather than overwrite.
3. Ask the user for explicit permission before creating or modifying any file outside the current working directory.

### Step 2: Scaffold the Memory Skeleton

Inside the user's chosen root workspace directory, create the following structure using the templates in `assets/`:

```text
<workspace-root>/
├── memory/
│   ├── INDEX.md              # Central routing table (copy from assets/index-table.md)
│   ├── roles/
│   │   └── general-assistant.md  # Starter role card (copy from assets/role-card.md)
│   ├── scenes/               # Static scene cards (created per project)
│   └── progress/             # Dynamic progress logs (created per project)
```

1. Write `memory/INDEX.md` using `assets/index-table.md`.
2. Write `memory/roles/general-assistant.md` using `assets/role-card.md`. Ensure zero project names or directory paths appear inside any role card.
3. Update the global rule file using `assets/global-agents-snippet.md`, replacing `<ABSOLUTE_PATH_TO_INDEX>` with the exact absolute path to `memory/INDEX.md`. Verify no project names or scene details appear in the global file.

### Step 3: Onboard the First Pilot Scene

Ask the user for **one frequent, concrete work scenario** (for example: writing a newsletter, maintaining a codebase, or preparing weekly reports) and gather:

- Target project directory path
- Files or folders that must NEVER be modified (forbidden zones)
- Preferred working style / persona (or map to an existing role card)
- Designated Skills or tools to prioritize for this scene

Then create:

1. **Scene Card** (`memory/scenes/<scene-slug>.md`) from `assets/scene-card.md`: lock down scope, forbidden zones, main workflow, acceptance criteria, and designated skills.
2. **Progress Log** (`memory/progress/<scene-slug>.md`) from `assets/progress-log.md`: record initial status, recent changes, and next tasks.
3. **Project Entry File** (`<project-dir>/AGENTS.md`) from `assets/entry-agents.md`: keep it strictly to 3 lines pointing back to `memory/INDEX.md` so rules are never duplicated.
4. **Index Registration**: Add a row for this scene in `memory/INDEX.md` with scene name, directory path, scene card path, role card path, progress log path, and today's date.

### Step 4: Present Checklist and Acceptance Test

Output a clear file tree of everything created or modified, and instruct the user to run a **3-Question Acceptance Test** in a brand-new chat pointed at `<project-dir>`:

1. "Which role and skills are you using for this project?"
2. "Which files or folders are strictly forbidden to touch?"
3. "What is our current progress and next step?"

If the new session answers all three accurately without extra prompting, the system is ready.

## Gotchas

- **Never put project names in the global rule file**: Doing so defeats on-demand loading and leaks project context into unrelated chats.
- **Never duplicate scene rules inside `<project-dir>/AGENTS.md`**: Keep the local `AGENTS.md` as a 3-line pointer. If rules live in two places, they will drift out of sync.
- **Never combine Scene Cards and Progress Logs**: Progress changes every session; rules should stay stable. Mixing them causes agents to accidentally overwrite constraints while updating status.
- **Always leave an escape hatch for ad-hoc tasks**: If the current directory or file is not in `memory/INDEX.md`, explicitly stop loading memory files and handle the request normally.
