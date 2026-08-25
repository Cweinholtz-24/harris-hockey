---
description: How to manage the task.md checklist - NEVER delete items, only move to Completed. Always sync to artifact directory for rich rendering.
---

# Task List Management Rules

## File Locations

> **IMPORTANT**: The canonical task list lives at the **project root**: `task.md`
>
> After every update to `task.md`, **copy it to the conversation artifact directory** so the user can view it with rich markdown rendering in the Antigravity panel.

```
# After editing task.md, always sync:
Copy-Item "<project-root>/task.md" "<artifactDir>/task.md" -Force
```

## Core Principles

1. **NEVER DELETE ITEMS** — Items are only moved between sections, never removed
2. **Two sections only**: `📋 To Do` and `✅ Completed`
3. **Preserve history** — Group completed items by sprint/date
4. **Single source of truth** — Always edit the project-root file first, then sync to artifacts
5. **Always sync** — After every task.md edit, copy to the artifact directory

## Rich Formatting Rules

Use these formatting features to keep the task board scannable and professional:

### To Do Section

- Use **tables** for backlog categories with columns like `#`, `Item`, `Priority`, `Effort`, `Notes`
- Use **emoji prefixes** for categories: 🐛 Bugs, ⭐ Features, 🏗️ Refactoring, 🔐 Security, 🔌 Integrations
- Use `- [ ]` for uncompleted items, `- [/]` for in-progress items
- Add a **project header** with metadata (repo link, live URL, tech stack)

### Completed Section

- **Wrap each sprint in a `<details>` block** to keep history collapsed but accessible
- Add a one-line summary in the `<summary>` tag: `<summary>📋 <strong>Feature Name</strong> (X items)</summary>`
- Add a **sprint date** next to each sprint heading: `*(Feb 17 2026)*`
- Add a **blockquote summary** under each sprint heading describing what was accomplished
- Use emoji tags on items: ✨ feature, 🐛 fix, 🎨 polish, 🔧 refactor

### General

- Use `---` horizontal rules between sections
- Use **clickable file links**: `[filename](file:///absolute/path/to/file)`
- Keep lines concise — no wrapped paragraphs in checklists

## Format Template

````markdown
# 🚀 Project Name — Task Board

> **Project**: Project Name
> **Stack**: Tech stack summary
> **Repo**: [org/repo](https://github.com/org/repo)
> **Live**: [url](https://url)

---

## 📋 To Do

### 🐛 Bugs & Polish

| # | Item | Priority | Notes |
|---|------|----------|-------|
| 1 | Fix the thing | High | Breaks on Chrome |

---

### ⭐ Features

- [ ] New feature idea
- [/] In-progress feature

---
---

## ✅ Completed

### Sprint XX: Description *(Date)*

> 🎨 One-line summary of what this sprint accomplished.

<details>
<summary>📋 <strong>Category</strong> (N items)</summary>

- [x] ✨ Completed feature
- [x] 🐛 Fixed bug (with context)

</details>
````

## When Starting Work

1. **Read task.md first** — review the full To Do section to find the relevant item
2. Mark it as in-progress: `- [/] Item name`
3. Add sub-items if breaking down the task
4. **Sync to artifact directory**

## When Completing Work

1. Move the item from "To Do" to "Completed"
2. Mark as complete: `- [x] Item name`
3. Add to appropriate sprint section in Completed (use `<details>` block)
4. Add emoji tag and context if helpful
5. **Sync to artifact directory**

## ⚡ Mandatory Update Checkpoints

> **CRITICAL**: task.md MUST be updated at these checkpoints — do not batch updates to end of session.

1. **Before every `git commit`** — update task.md with any items completed or in-progress BEFORE committing code. Include task.md in the commit.
2. **On every EXECUTION → VERIFICATION transition** — update task.md to mark the current item as `[x]` completed
3. **After completing a sprint or multi-item session** — do a **backlog audit**: scan all open To Do / Backlog items and check if any were already implemented in the codebase but not yet moved to Completed
4. **When a new feature/fix is done but wasn't on the task board** — add it to the appropriate sprint in Completed (don't leave undocumented work)

## Backlog Audit Checklist

Run this audit at the end of each sprint or when the user asks for task board status:

- [ ] Review each open backlog item — is it already implemented in the codebase?
- [ ] Check for completed `[x]` items still sitting in the To Do section (move them to Completed)
- [ ] Verify sprint item counts match the actual number of items in each `<details>` block
- [ ] Ensure no work was done that isn't reflected anywhere on the board

## DO NOT

- ❌ Delete items when completing them
- ❌ Overwrite the entire file with a shortened version
- ❌ Remove sprint history
- ❌ Summarize/consolidate completed items
- ❌ Forget to sync to artifact directory after edits
- ❌ Batch task.md updates to end of session — update as you go
- ❌ Leave completed items in the To Do section

## DO

- ✅ Move items from To Do → Completed
- ✅ Keep all historical items
- ✅ Add sprint labels for completed work
- ✅ Use rich formatting (tables, details blocks, emoji tags)
- ✅ Include helpful context in parentheses
- ✅ Sync to artifact directory after every update
- ✅ Update task.md BEFORE every git commit
- ✅ Audit backlog items against codebase after each sprint

