---
name: workspace-init
description: Initialize the five-layer on-demand workspace memory skeleton (Global Entry - Index Table - Role Cards - Scenes - Progress) in an empty workspace directory. User-invoked only for first-time setup.
disable-model-invocation: true
---

# workspace-init

Scaffold a lightweight, on-demand workspace memory and rule skeleton so future AI sessions load only the exact rules, roles, forbidden zones, and progress needed for the active project.

## Core Design Principles

- **Zero Context Pollution**: Keep the global entry file minimal (~10 lines). Never put project names or scene rules into global rules.
- **Strict Separation of Concerns**: Keep reusable Role Cards (how to work), static Scene Cards (what to work on and what not to touch), and dynamic Progress Logs (session state) in separate files.
- **Safe Global Edits**: Inspect any existing global rule file first and ask for explicit permission before creating or modifying files outside the working directory.

## Workflow

### Step 1: Detect Environment and Confirm Global Target

1. Identify which AI tool or harness the user is running:
   - DSH / Codex / generic `AGENTS.md` tools: `~/.dsh/AGENTS.md` or `~/.codex/AGENTS.md`
   - Claude Code: `~/.claude/CLAUDE.md`
   - Cursor or project-only setups: ask the user where their global rules live.
2. Check whether the target global file already exists. Read it first so you can merge rather than overwrite.
3. Ask the user for explicit permission before modifying any file outside the current working directory.

### Step 2: Scaffold the Memory Skeleton

Inside the chosen root workspace directory, create the following structure using the templates in `assets/`:

```text
<workspace-root>/
├── memory/
│   ├── INDEX.md                  # Copy from assets/index-table.md
│   ├── roles/
│   │   └── general-assistant.md  # Copy from assets/role-card.md
│   ├── scenes/                   # Static scene cards (populated by workspace-interview)
│   └── progress/                 # Dynamic progress logs (updated by workspace-wrapup)
```

1. Write `memory/INDEX.md` using `assets/index-table.md`.
2. Write `memory/roles/general-assistant.md` using `assets/role-card.md`. Ensure zero project names or directory paths appear inside any role card.
3. Append `assets/global-agents-snippet.md` to the approved global rule file, replacing `<ABSOLUTE_PATH_TO_INDEX>` with the exact absolute path to `memory/INDEX.md`.

### Step 3: Next Step

Output the created file tree and instruct the user to run **`/workspace-interview`** to onboard their first concrete project scene.

## Gotchas

- Never put project names in the global rule file.
- Never run this initialization automatically during ad-hoc tasks; it should only run when the user explicitly initializes a workspace.
