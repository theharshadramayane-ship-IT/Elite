elite/
├── src/ # Application source code
├── docs/ # Professional documentation
├── public/ # Static assets (images, icons)
├── .gitignore # Git ignore rules
├── package.json # Dependencies and scripts
├── tsconfig.json # TypeScript configuration
├── next.config.ts # Next.js configuration
├── tailwind.config.ts # Tailwind CSS configuration
├── components.json # shadcn/ui configuration
└── README.md # Project overview

text

## `/src/app` — Next.js App Router Pages
src/app/
├── layout.tsx # Root layout (nav bar, fonts, metadata)
├── page.tsx # Dashboard (landing page)
├── globals.css # Global Tailwind styles
├── assets/
│ ├── page.tsx # Asset registry (list, search, filter)
│ └── [id]/
│ └── page.tsx # Asset detail view (dynamic route)
└── maintenance/
└── page.tsx # Maintenance schedule (upcoming + overdue)

text

## `/src/components` — React Components
src/components/
├── assets/
│ ├── AssetTable.tsx # Table with search, filter, pagination
│ ├── AssetCard.tsx # Card view for mobile
│ ├── AssetFilters.tsx # Filter controls (type, condition, location)
│ └── AssetStats.tsx # Dashboard stat cards
├── maintenance/
│ ├── MaintenanceTable.tsx
│ └── MaintenanceBadge.tsx
└── ui/ # shadcn/ui primitives (auto-generated)
├── button.tsx
├── card.tsx
├── table.tsx
├── input.tsx
└── ...

text

## `/src/data` — Mock Data (Phase 1)
src/data/
├── assets.json # 6+ mock assets with geo-tags
└── maintenance.json # 3+ mock maintenance records

text

Phase 2: This folder is removed. Components fetch from `/api/assets` instead.

## `/src/lib` — Utilities and Types
src/lib/
├── utils.ts # cn(), formatCurrency(), formatDate()
└── types.ts # Asset, Maintenance, AuditLog types

text

## `/docs` — Documentation
docs/
├── ROADMAP.md # 4-phase roadmap
├── architecture/
│ ├── system-overview.md # This file's sibling — system design
│ └── folder-structure.md # This file
├── api/
│ ├── endpoints.md # REST endpoint contracts
│ └── error-handling.md # Error codes and formats
├── database/
│ ├── schema.md # PostgreSQL tables and relationships
│ └── rls-policies.md # Row-Level Security policies
├── guides/
│ ├── development.md # Local setup guide
│ ├── deployment.md # Vercel + Azure deployment
│ └── contributing.md # Branch naming, commit convention
└── spm/
├── scope.md # SPM project scope
├── quality-metrics.md # Measurable quality goals
├── risk-plan.md # Risk register and mitigation
└── resource-plan.md # Resource and cost plan

text

## Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `AssetTable.tsx` |
| Hooks | camelCase with `use` prefix | `useAssets.ts` |
| Utilities | camelCase | `formatCurrency.ts` |
| Pages | lowercase (Next.js convention) | `page.tsx` |
| Data files | lowercase | `assets.json` |
| Docs | kebab-case | `system-overview.md` |

## Import Aliases

`@/*` maps to `src/*`:

```typescript
import { AssetTable } from "@/components/assets/AssetTable";
import { formatCurrency } from "@/lib/utils";
import type { Asset } from "@/lib/types";