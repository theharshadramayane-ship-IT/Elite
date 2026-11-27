# Elite — Roadmap

## Phase 1 — Frontend (Current)

Goal: Build the complete UI with mock data, ready for backend integration.

- [x] Project setup
- [x] Documentation sprint
- [ ] shadcn/ui component library
- [ ] Asset registry page (list, search, filter)
- [ ] Dashboard (counts, condition breakdown)
- [ ] Asset detail view (lifecycle history)
- [ ] Maintenance schedule page
- [ ] Search & filter across assets
- [ ] Responsive design (mobile + desktop)
- [ ] Deploy to Vercel

## Phase 2 — Backend (Rust/Go + PostgreSQL)

Goal: Replace mock JSON with a real API and database.

- [ ] Choose backend: Rust (Axum) or Go (Fiber)
- [ ] PostgreSQL schema for assets, maintenance, audit_log
- [ ] PostGIS extension for geo queries
- [ ] REST API endpoints (see docs/api/endpoints.md)
- [ ] Immutable audit log
- [ ] Row-Level Security (RLS) policies
- [ ] Replace mock JSON with API calls
- [ ] API tests

## Phase 3 — Polish

Goal: Make the system production-grade.

- [ ] Authentication (Admin + Field Worker roles)
- [ ] PDF export of asset reports
- [ ] Dark mode
- [ ] Map view (Leaflet + OpenStreetMap)
- [ ] Bulk import (CSV upload)
- [ ] Email alerts for overdue maintenance
- [ ] Accessibility audit (WCAG AA)

## Phase 4 — Scale

Goal: Support multiple departments and mobile access.

- [ ] Multi-department support
- [ ] Mobile app (React Native)
- [ ] Azure deployment (Container Apps + Azure PostgreSQL)
- [ ] CI/CD with GitHub Actions
- [ ] Monitoring (Sentry + Azure Monitor)
- [ ] Backup and disaster recovery plan

---

## Milestones

| Milestone | Target | Status |
|-----------|--------|--------|
| M1: Documentation complete | Week 1 | In progress |
| M2: Frontend MVP | Week 3 | Not started |
| M3: Backend API | Week 6 | Not started |
| M4: Production deploy | Week 8 | Not started |