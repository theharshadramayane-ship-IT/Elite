# Elite — SPM Project Scope

## Project Name

Elite — Government Asset Management System

## Project Vision

Provide every government department with a single, trustworthy system to track public assets from procurement to disposal, with proactive maintenance and a tamper-proof audit trail.

---

## Scope Statement

Elite will provide a centralized, geo-tagged registry of government assets with lifecycle tracking, proactive maintenance scheduling, and immutable audit trails. Phase 1 delivers a complete frontend using mock data. Phase 2 adds a Rust/Go backend and PostgreSQL database.

---

## In Scope

### Phase 1 — Frontend (Current)

| Item | Description | Deliverable |
|------|-------------|-------------|
| Asset Registry | List all assets with search, filter, pagination | `src/app/assets/page.tsx` |
| Dashboard | Counts, condition breakdown, overdue maintenance | `src/app/page.tsx` |
| Asset Detail | Full lifecycle view for one asset | `src/app/assets/[id]/page.tsx` |
| Maintenance Schedule | Upcoming and overdue tasks | `src/app/maintenance/page.tsx` |
| Mock Data | 6 assets, 3 maintenance records | `src/data/*.json` |
| Documentation | 16 files in `/docs` | This folder |
| UI Components | shadcn/ui primitives + domain components | `src/components/*` |
| Type Safety | TypeScript strict mode, no `any` | `tsconfig.json` |
| Responsive Design | Mobile + desktop | Tailwind breakpoints |

### Phase 2 — Backend (Planned)

| Item | Description |
|------|-------------|
| REST API | Rust (Axum) or Go (Fiber) |
| PostgreSQL | Assets, maintenance, audit_log tables |
| PostGIS | Geo-spatial queries |
| Audit Log | Append-only, trigger-driven |
| RLS | Role-based access control |
| API Tests | Unit + integration |

### Phase 3 — Polish (Planned)

Authentication, PDF export, dark mode, map view, CSV import, email alerts.

### Phase 4 — Scale (Planned)

Multi-department support, mobile app, Azure deployment, CI/CD, monitoring.

---

## Out of Scope

These items are explicitly excluded from the current phase:

| Item | Reason |
|------|--------|
| User authentication | Phase 2 |
| Real-time updates | Phase 3 |
| Mobile app | Phase 4 |
| Payment processing | Not part of asset management |
| Citizen-facing portal | Internal tool only |
| Multi-currency | Single currency in Phase 1 |
| Offline mode | Phase 4 |
| Third-party integrations | No external systems in Phase 1 |

Any request for an out-of-scope item must go through a change request (see below).

---

## Deliverables

### Phase 1

| # | Deliverable | Acceptance Criteria |
|---|-------------|---------------------|
| 1 | Frontend app | All pages load without errors |
| 2 | Asset registry | Search + filter + pagination work |
| 3 | Dashboard | Counts match mock data exactly |
| 4 | Asset detail | Shows full lifecycle for any asset |
| 5 | Maintenance schedule | Shows due + overdue correctly |
| 6 | Documentation | 16 files, all links valid |
| 7 | Mock dataset | 6 assets, 3 maintenance records |
| 8 | GitHub repo | 25+ commits, conventional messages |
| 9 | Vercel deployment | Live URL, no console errors |

### Phase 2

| # | Deliverable | Acceptance Criteria |
|---|-------------|---------------------|
| 1 | REST API | All endpoints from `docs/api/endpoints.md` work |
| 2 | PostgreSQL | Schema from `docs/database/schema.md` applied |
| 3 | RLS | Policies from `docs/database/rls-policies.md` enforced |
| 4 | Audit log | Every change recorded, no update/delete allowed |
| 5 | API tests | 80%+ coverage |

---

## Assumptions

1. The primary users are government admins and field workers.
2. Assets have a single location (no mobile assets in Phase 1).
3. One asset belongs to one department (multi-department is Phase 4).
4. The system is English-only in Phase 1 (multi-language is Phase 3).
5. The frontend is deployed on Vercel; backend on Azure (Phase 2).

---

## Constraints

| Constraint | Impact |
|------------|--------|
| Solo developer | Phases must be sequential, not parallel |
| No budget for paid tools | Use free tiers (Vercel, GitHub, Supabase) |
| No real government data | Use mock data in Phase 1 |
| Browser-only in Phase 1 | No mobile app until Phase 4 |

---

## Stakeholders

| Role | Responsibility |
|------|----------------|
| Developer | Build frontend, write docs, manage repo |
| Reviewer (self) | Code review before merge |
| Future PM | Track progress via ROADMAP.md |
| Future government client | Provide real data in Phase 2 |

---

## Success Criteria

Phase 1 is successful when:

1. All 9 deliverables above are complete.
2. A new developer can clone the repo and run it in under 5 minutes.
3. Every architectural decision is documented.
4. The GitHub repo has 25+ meaningful commits.
5. The Vercel deployment is live and error-free.

---

## Change Request Process

Any change to scope must:

1. Be written down as a GitHub issue.
2. Explain why it is needed.
3. Estimate the impact on timeline and deliverables.
4. Be approved before implementation.

No verbal scope changes. Everything in writing.

---

## Scope Boundaries Summary

| In Scope | Out of Scope |
|----------|--------------|
| Asset registry | Citizen portal |
| Dashboard | Payment processing |
| Maintenance schedule | Mobile app (Phase 4) |
| Mock data (Phase 1) | Real government data (Phase 2) |
| Documentation | Multi-language (Phase 3) |
| Vercel deployment | Azure backend (Phase 2) |