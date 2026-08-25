---
description: Create or update a CLAUDE.md handoff document so any AI IDE can onboard to the project instantly
---

# Handoff Document Workflow

Every project should have a `CLAUDE.md` at its root. This file is automatically read by Claude Code, Cursor, Windsurf, and similar AI IDEs when opening a project.

## When to Create

- When initializing a new project
- When an existing project doesn't have one yet

## When to Update

- After completing a major sprint or feature
- After changing the tech stack, auth flow, or deployment setup
- After adding/removing environment variables
- After adding new security controls or API conventions
- After any architectural change that would trip up a new developer

## Required Sections

Every `CLAUDE.md` must include these sections (skip any that don't apply):

### 1. Header
- Project name, repo URL, live URL, last updated date

### 2. Stack
- Table of layer → technology (framework, language, DB, ORM, auth, hosting, etc.)

### 3. Key Commands
```
npm run dev / npm run build / deploy commands / DB commands
```

### 4. Architecture Overview
- Directory tree of `src/` (or equivalent) with 1-line purpose per directory/file
- Only list important files, not every single file

### 5. Authentication Flow
- Diagram or step-by-step of the auth pipeline
- Roles and how they're enforced
- Session details (type, duration, refresh behavior)

### 6. Database
- Provider, schema location, how to make changes
- Key models (1-line each)
- Migration strategy (prisma push vs migrate, etc.)

### 7. Security Controls (if applicable)
- Table mapping each control to its implementation file(s)

### 8. API/Code Conventions
- Patterns the codebase follows (error handling, validation, logging, etc.)
- Rules that must be followed (e.g., "never use native confirm()")

### 9. Environment Variables
- List all required env vars (no values, just names + descriptions)

### 10. Important Patterns & Gotchas
- Non-obvious business logic, special routing, deprecated items with deadlines
- Things that would surprise a new developer

### 11. Current State & Backlog
- Recently completed work
- Open items and backlog (reference task.md if it exists)

### 12. Files to Read First
- Ordered list of 5-7 files a new developer/AI should read to get oriented

## Style Rules

1. **Be concise** — this is a reference doc, not a novel. Use tables and bullet points.
2. **No secrets** — never put API keys, passwords, or connection strings in this file.
3. **Keep it current** — stale docs are worse than no docs. Update after every major change.
4. **Use relative paths** — reference files relative to the project root.
5. **Link to detail docs** — if there's a DEVELOPMENT.md or similar, reference it for deep dives rather than duplicating content.

## Copying to New Projects

When starting a new project, copy this workflow:
```
cp C:\Users\cwein\.agent\global-workflows\handoff-doc.md <project>\.agent\workflows\handoff-doc.md
```

Then create the initial `CLAUDE.md` following the template above.
