---
name: workspace-wrapup
description: Wrap up a workspace session by checking that no forbidden zones were violated, summarizing completed work, and updating the active project's Progress Log so the next session or device can resume seamlessly. Use when finishing a task, wrapping up a session, or when the user asks to save progress before switching chats or computers.
---

# workspace-wrapup

Close out a work session cleanly so the next chat—or a brand-new computer—picks up right where you left off without re-explaining context.

## When to Use

- The user says "wrap up", "save progress", "we're done for today", or asks to update the progress log.
- You have completed a meaningful milestone in a registered workspace scene and need to persist the new state.

## Workflow

### Step 1: Locate the Active Scene

1. Check `memory/INDEX.md` to match the current working directory or target files to a registered scene.
2. If no scene matches, do not create or modify any memory files—inform the user this was an ad-hoc session.
3. Read the matched **Scene Card** (`memory/scenes/<scene-slug>.md`) and **Progress Log** (`memory/progress/<scene-slug>.md`) in full.

### Step 2: Run Guardrail & Scope Check

Before recording progress, verify:
- Were any **Forbidden Zones** in the Scene Card modified or deleted? If yes, flag them clearly to the user immediately.
- Were all **Acceptance Criteria** for the completed task satisfied, or are items still pending?

### Step 3: Update Only the Progress Log

Update `memory/progress/<scene-slug>.md` with:
- **Current Status**: Current stage and today's date (`Last Updated`).
- **Recent Changes**: Concise bullet points of files created, edited, or decisions made this session.
- **Next Tasks (Todo)**: Check off completed items (`[x]`) and list the exact next actionable steps (`[ ]`).
- **Known Pitfalls / Notes**: Any blockers, edge cases, or environment notes discovered today.

### Step 4: Confirm Handoff

Reply with a brief 3-bullet summary: what was saved to the Progress Log, confirmation that no forbidden zones were touched, and the exact next task ready for the next session.

## Gotchas

- **Never edit the Scene Card or Role Card from wrap-up**: Static rules stay untouched; only the Progress Log changes.
- Keep entries concise and factual so future sessions load fast without token bloat.
