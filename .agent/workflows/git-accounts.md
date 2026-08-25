---
description: Select the correct Git account (24 Buffalo vs Allbridge) when initializing a new project repo.
---

# Git Account Selection

## Rules

- **All repos MUST be created as private** (`--private` flag with `gh repo create`). Never use `--public` unless explicitly requested.
- Always set git config **per-repo**, never globally.

## Accounts

| Account | Email | Use For |
|---------|-------|---------|
| **24 Buffalo** (personal) | `cweinholtz@24buffalo.com` | 24 Buffalo projects, personal projects, Weinholtz Glass, side projects |
| **Allbridge** (work) | `cweinholtz@allbridge.com` | Work/corporate projects, Allbridge repos |

## When Starting a New Project

1. **Determine** which account the project belongs to based on the table above
2. **If unclear**, ask the user which account to use before initializing git
3. **Configure** the local git user for the project:

```bash
# For 24 Buffalo / personal projects:
git config user.name "Christian Weinholtz"
git config user.email "cweinholtz@24buffalo.com"

# For Allbridge / work projects:
git config user.name "Christian Weinholtz"
git config user.email "cweinholtz@allbridge.com"
```

1. **Do NOT** set these globally — always set per-repo to avoid cross-contamination

## GitHub Org Mapping

- `cweinholtz@24buffalo.com` → GitHub: **Cweinholtz-24** / `christian-weinholtzs-projects` (personal Vercel)
- `cweinholtz@allbridge.com` → Work/corporate GitHub org repos
