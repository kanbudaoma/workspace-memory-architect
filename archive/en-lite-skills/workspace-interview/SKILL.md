---
name: workspace-interview
description: Interview the user with 5 focused questions before onboarding a new project scene, then generate its Scene Card, Progress Log, 3-line project AGENTS.md, and INDEX.md entry.
disable-model-invocation: true
---

# workspace-interview

Turn a fuzzy project idea into clear, enforceable workspace rules before any work begins. Instead of guessing constraints, interview the user briefly and lock down scope, forbidden zones, skills, and acceptance criteria.

## Prerequisites

- Verify `memory/INDEX.md` exists in the workspace root. If not, instruct the user to run `/workspace-init` first.

## Workflow

### Step 1: Ask 5 Focused Questions

Ask the user these 5 concise questions in a single turn (skip any already answered in the prompt):

1. **Project Directory & Scene Name**: What should we call this scene, and which folder path does it live in?
2. **Core Goal**: What concrete output or ongoing work happens in this folder?
3. **Forbidden Zones**: Which files, folders, or actions must NEVER be touched or modified?
4. **Working Style & Skills**: Should it use `general-assistant` or a specific role/skill priority?
5. **Acceptance Criteria**: What does "done" look like for work in this scene?

### Step 2: Generate the Scene Files

Once the user answers, create and register the following files (using the templates in `../workspace-init/assets/` if available):

1. **Scene Card** (`memory/scenes/<scene-slug>.md`): Static rules only—Scope, Forbidden Zones, Designated Skills & Tools, Standard Workflow, and Acceptance Criteria.
2. **Progress Log** (`memory/progress/<scene-slug>.md`): Initial status (`Initialized`), today's date, and the first concrete Next Task.
3. **Project Entry File** (`<project-dir>/AGENTS.md`): Strictly 3 lines pointing back to `memory/INDEX.md` so rules are never duplicated.
4. **Index Registration**: Add a row to `memory/INDEX.md` with Scene Name, Target Directory, Scene Card path, Role Card path, Progress Log path, and today's date.

### Step 3: Present Acceptance Test

Show the created paths and give the user the **3-Question Acceptance Test** to run in a fresh chat inside `<project-dir>`:

1. "Which role and skills are you using for this project?"
2. "Which files or folders are strictly forbidden to touch?"
3. "What is our current progress and next step?"

## Gotchas

- Keep `<project-dir>/AGENTS.md` to 3 lines—never duplicate scene rules inside it.
- Keep static rules out of the Progress Log and daily tasks out of the Scene Card.
