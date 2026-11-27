# Elite — Contributing Guide

## Overview

This guide explains how to contribute to Elite. It covers branch naming, commit conventions, pull request process, and code review standards. Following these rules keeps the project history clean and the codebase maintainable.

---

## Getting Started

1. Read `docs/guides/development.md` to set up the project locally.
2. Read `docs/architecture/system-overview.md` to understand the system.
3. Pick an issue from GitHub Issues or propose a new one.
4. Create a branch, make changes, open a pull request.

---

## Branch Naming

Every branch must use a prefix. This makes the Git history readable and helps CI tools categorize changes.

| Prefix | Use | Example |
|--------|-----|---------|
| `feat/` | New feature | `feat/asset-registry-page` |
| `fix/` | Bug fix | `fix/maintenance-date-format` |
| `docs/` | Documentation only | `docs/api-endpoints` |
| `chore/` | Maintenance, deps, config | `chore/update-tailwind` |
| `refactor/` | Code restructure, no behavior change | `refactor/asset-table` |
| `test/` | Adding or fixing tests | `test/asset-filters` |

Rules:
- Use lowercase
- Use hyphens, not underscores
- Keep under 50 characters
- One branch per logical change

---

## Commit Convention

Elite follows [Conventional Commits](https://www.conventionalcommits.org/).

Format:
<type>(<scope>): <subject>

text

### Types

| Type | When to use |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation |
| `style` | Formatting, no code change |
| `refactor` | Code restructure, no behavior change |
| `test` | Adding or fixing tests |
| `chore` | Build, deps, config |

### Scope

Optional but recommended. Examples: `assets`, `maintenance`, `api`, `db`, `ui`, `spm`.

### Subject

- Imperative mood: "add", not "added"
- Lowercase first letter
- No period at end
- Max 72 characters

### Examples
feat(assets): add search and filter to registry
fix(maintenance): correct overdue calculation
docs(api): add pagination examples
refactor(ui): extract AssetTable into smaller components
test(assets): add unit tests for filter logic
chore(deps): bump next to 15.1

text

### Body (Optional)

For non-trivial changes, add a body after a blank line:
feat(assets): add geo-distance filter

Adds a radius filter to the asset registry page. Uses Haversine
distance in Phase 1 and PostGIS in Phase 2.

Closes #42

text

### Footer (Optional)

Reference issues and breaking changes:
Closes #42
BREAKING CHANGE: /api/assets now returns meta.pages instead of meta.totalPages

text

---

## Pull Request Process

### 1. Create the branch

```bash
git checkout main
git pull origin main
git checkout -b feat/asset-registry-page
2. Make changes
Follow code style from docs/guides/development.md.

3. Commit
bash
git add <files>
git commit -m "feat(assets): add search and filter to registry"
4. Push
bash
git push -u origin feat/asset-registry-page
5. Open the PR
On GitHub:

Click Compare & pull request

Fill in the PR template (see below)

Link related issues

Request a review

Wait for CI to pass

6. Address review comments
bash
git add <files>
git commit -m "fix(assets): address review comment on filter logic"
git push
The PR updates automatically.

7. Merge
Use Squash and merge. This keeps main history linear and clean.

Pull Request Template
Create .github/pull_request_template.md with:

markdown
## Summary

Brief description of what this PR does.

## Related Issue

Closes #<issue-number>

## Changes

- [ ] Change 1
- [ ] Change 2

## Screenshots

(For UI changes)

## Checklist

- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] No TypeScript errors (`tsc --noEmit`)
- [ ] Tests added or updated (if applicable)
- [ ] Docs updated (if behavior changed)
- [ ] PR title follows commit convention
- [ ] No secrets or `.env` files committed
Code Review Standards
As a reviewer
Check:

Correctness — Does the code do what it claims?

Tests — Are there tests for the new behavior?

Readability — Can a new team member understand it?

Performance — Any obvious N+1 queries or unnecessary re-renders?

Security — Any injection, XSS, or auth bypass?

Docs — Is documentation updated?

Style — Does it follow the project conventions?

As an author
Respond to every comment

Don't take feedback personally

If you disagree, explain why

Mark resolved conversations after fixing

Request re-review after changes

Review SLA
PR size	Expected first review
< 100 lines	Within 24 hours
100–500 lines	Within 48 hours
> 500 lines	Split into smaller PRs
Testing Requirements
Change type	Tests required
New feature	Unit + integration
Bug fix	Regression test
Refactor	Existing tests must pass
Docs	None
Chore	None
Phase 1 has no automated tests. Phase 2 adds Vitest and Playwright. Until then, include manual test steps in the PR description.

Coding Standards
TypeScript
No any in application code

Use unknown and narrow with type guards

Prefer type over interface unless extending

Use readonly for props and arrays that should not mutate

React
Functional components only

Props typed with type Props = { ... }

No inline styles; use Tailwind

Use useMemo and useCallback only when measured

Keep components under 150 lines; extract if larger

Naming
Item	Convention	Example
Component file	PascalCase	AssetTable.tsx
Hook file	camelCase with use	useAssets.ts
Utility	camelCase	formatCurrency.ts
Type	PascalCase	type Asset
Constant	SCREAMING_SNAKE	MAX_PAGE_SIZE
Test file	.test.ts suffix	utils.test.ts
Git Hygiene
One logical change per commit

Never commit .env, node_modules, or build artifacts

Rebase before merging (no merge commits on feature branches)

Delete branches after merge

Reporting Issues
Use GitHub Issues. Include:

Title — Short, specific

Description — What happened, what you expected

Steps to reproduce — Numbered list

Environment — OS, Node version, browser

Screenshots — For UI issues

Logs — Include requestId for API errors

Issue Template
Create .github/ISSUE_TEMPLATE/bug_report.md:

markdown
---
name: Bug report
about: Report a bug
---

**Describe the bug**
A clear description of what the bug is.

**To reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable.

**Environment**
- OS:
- Node version:
- Browser:
Communication
Channel	Use
GitHub Issues	Bug reports, feature requests
Pull Requests	Code discussion
GitHub Discussions	Questions, ideas
Email	Security issues (do not open public issues)
