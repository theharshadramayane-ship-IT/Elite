# Elite — Development Guide

## Overview

This guide explains how to set up Elite locally, run it, and contribute code. Phase 1 is frontend-only. Phase 2 adds a Rust/Go backend.

---

## Prerequisites

| Tool | Version | Notes |
|------|---------|-------|
| Node.js | 18 LTS or 20 LTS | Required for Next.js |
| npm | 10+ | Comes with Node.js |
| Git | 2.40+ | Version control |
| VS Code | Latest | Recommended editor |
| Rust or Go | Latest | Only for Phase 2 backend |

Verify:
```bash
node -v
npm -v
git --version

Local Setup
1. Clone the repository
bash
git clone https://github.com/theharshadramayane-ship-IT/Elite.git
cd Elite
2. Install dependencies
bash
npm install
3. Start the development server
bash
npm run dev
Open http://localhost:3000

Project Scripts
Script	Command	Purpose
Dev	npm run dev	Start dev server with hot reload
Build	npm run build	Production build
Start	npm start	Serve production build
Lint	npm run lint	Run ESLint
Environment Variables
Phase 1 needs no environment variables.

Phase 2 will add a .env.local file:

bash
# Phase 2 — do not commit this file
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
A .env.example file will be committed with empty values.

Code Style
Rule	Standard
Language	TypeScript strict mode
Indentation	2 spaces
Semicolons	Required
Quotes	Double quotes in TS, backticks for templates
Components	PascalCase files
Hooks	camelCase with use prefix
Utilities	camelCase
CSS	Tailwind utility classes only
Imports	Alias @/* for src/*
Example:

typescript
import { AssetTable } from "@/components/assets/AssetTable";
import { formatCurrency } from "@/lib/utils";
import type { Asset } from "@/lib/types";
Branch Naming
Prefix	Use
feat/	New feature
fix/	Bug fix
docs/	Documentation
chore/	Maintenance, dependencies
refactor/	Code restructure, no behavior change
Examples:

text
feat/asset-registry-page
fix/maintenance-date-format
docs/api-endpoints
chore/update-tailwind
Commit Convention
Follow Conventional Commits:

text
<type>(<scope>): <subject>
Examples:

text
feat(assets): add search and filter to registry
fix(maintenance): correct overdue calculation
docs(api): add pagination examples
chore(deps): bump next to 15.1
Rules:

Subject in imperative mood ("add", not "added")

Max 72 characters

No period at end

One logical change per commit

Pull Request Checklist
Before opening a PR:

□ npm run build passes
□ npm run lint passes
□ No TypeScript errors (tsc --noEmit)
□ Screenshots added for UI changes
□ Docs updated if behavior changed
□ PR title follows commit convention
Folder Conventions
Folder	Contents
src/app	Pages (App Router)
src/components/ui	shadcn primitives (do not edit manually)
src/components/assets	Asset-specific components
src/data	Mock JSON (Phase 1 only)
src/lib	Utilities and types
docs	Documentation
Adding a shadcn Component
bash
npx shadcn@latest add <component>
Example:

bash
npx shadcn@latest add dialog
The component lands in src/components/ui/. Import it like:

typescript
import { Dialog } from "@/components/ui/dialog";
Testing (Phase 1)
Phase 1 has no automated tests. Manual checks:

All pages load without console errors.

Search filters assets by name and code.

Condition filter shows correct subsets.

Dashboard counts match the mock data.

Layout is responsive at 375px and 1440px widths.

Phase 2 will add Vitest (unit) and Playwright (E2E).

Debugging Tips
Problem	Fix
Module not found: @/...	Check tsconfig.json paths and next.config.ts
Tailwind classes not applying	Restart dev server, check globals.css imports
shadcn component missing styles	Re-run npx shadcn@latest init
Port 3000 in use	npm run dev -- -p 3001
Getting Help
Check existing docs in /docs

Search GitHub Issues

Open a new issue with:

Steps to reproduce

Expected vs actual behavior

Screenshots or logs

requestId if API-related (Phase 2)
