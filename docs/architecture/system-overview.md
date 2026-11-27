# Elite — System Overview

## Purpose

Elite is a government asset management system that tracks public assets across their full lifecycle — from procurement to disposal. It provides a centralized registry, geo-tagging, proactive maintenance scheduling, and an immutable audit trail.

## Problem It Solves

Government asset management suffers from five documented failures:

1. **No centralized record** — Agencies do not know what assets they own, where they are, or their condition. This leads to buying new assets when existing ones could be repaired.
2. **Knowledge loss** — Asset history, repair timelines, and maintenance schedules live in employees' memory. When they leave, the knowledge leaves with them.
3. **No audit trail** — Regulators and citizens cannot verify how public assets are managed. History must be reconstructed from paper or spreadsheets.
4. **Reactive maintenance** — Assets are ignored until they break. Emergency repairs cost more and shorten asset life.
5. **Data silos** — Financial data (finance team) and operational data (field team) are stored separately. There is no single source of truth.

## High-Level Architecture
┌─────────────────────────────────────────┐
│ Client (Browser) │
│ Next.js 15 App Router + React │
└──────────────┬──────────────────────────┘
│
┌──────────────▼──────────────────────────┐
│ Frontend Layer (Phase 1) │
│ - Dashboard │
│ - Asset Registry (list/search/filter) │
│ - Asset Detail View │
│ - Maintenance Schedule │
│ - Geo view (Phase 3) │
└──────────────┬──────────────────────────┘
│
┌──────────────▼──────────────────────────┐
│ Data Layer (Phase 1) │
│ - Mock JSON files │
│ - Local transformation │
└──────────────┬──────────────────────────┘
│
┌──────────────▼──────────────────────────┐
│ Data Layer (Phase 2) │
│ - Rust (Axum) or Go (Fiber) API │
│ - PostgreSQL + PostGIS │
│ - Immutable audit log │
│ - Row-Level Security │
└─────────────────────────────────────────┘

## Component Responsibilities

| Component | Responsibility |
|-----------|----------------|
| Dashboard | Aggregate counts, condition breakdown, overdue maintenance |
| Asset Registry | List all assets with search, filter, and pagination |
| Asset Detail | Full lifecycle history for one asset |
| Maintenance Schedule | Upcoming and overdue maintenance tasks |
| Audit Log | Immutable record of every change (Phase 2) |

## Design Principles

1. **Frontend-first** — The UI works without a backend. Mock JSON is swapped for an API in Phase 2.
2. **Type-safe** — TypeScript everywhere. No `any` in application code.
3. **Audit-ready** — Every asset change is traceable. Audit logs are append-only.
4. **Geo-aware** — Every asset has coordinates. PostGIS enables spatial queries in Phase 2.
5. **Scalable** — The frontend is decoupled from the data source. Rust/Go can replace mock JSON without UI changes.
6. **Accessible** — WCAG AA target. shadcn/ui provides accessible primitives.

## Technology Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | Next.js 15 (App Router) | Server components, file-based routing, Vercel deployment |
| Language | TypeScript | Type safety prevents runtime errors in financial/asset data |
| Styling | Tailwind CSS | Utility-first, consistent design, small bundle |
| UI Components | shadcn/ui (Base UI + Nova preset) | Accessible, copy-paste, no lock-in |
| Backend (Phase 2) | Rust (Axum) or Go (Fiber) | Memory safety (Rust) or simplicity (Go); both fast |
| Database (Phase 2) | PostgreSQL + PostGIS | Relational integrity, spatial queries, open source |
| Deployment | Vercel (frontend), Azure (backend) | Free tier for frontend, enterprise-grade for backend |

## Non-Goals (Phase 1)

- Authentication
- Real-time updates
- Mobile app
- PDF export
- Email notifications
- Multi-department support

These are planned for Phase 2 and beyond (see ROADMAP.md).