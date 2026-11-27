# Elite — SPM Quality Metrics

## Overview

Quality metrics make "done" measurable. Every metric below has a target, a measurement method, and a review cadence. A phase is not complete until all its metrics pass.

---

## Phase 1 — Frontend Quality Metrics

### Performance

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| Lighthouse Performance | ≥ 90 | Chrome DevTools | Per page, before merge |
| First Contentful Paint | < 1.5s | Lighthouse | Per page |
| Largest Contentful Paint | < 2.5s | Lighthouse | Per page |
| Total Blocking Time | < 200ms | Lighthouse | Per page |
| Cumulative Layout Shift | < 0.1 | Lighthouse | Per page |
| Bundle size (first load JS) | < 200KB | `next build` output | Per merge |

### Accessibility

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| Lighthouse Accessibility | ≥ 95 | Chrome DevTools | Per page |
| WCAG level | AA | Manual + axe DevTools | Per release |
| Color contrast | ≥ 4.5:1 | axe DevTools | Per component |
| Keyboard navigation | All interactive elements reachable | Manual | Per release |
| Screen reader labels | All inputs and buttons labeled | Manual | Per release |

### Code Quality

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| TypeScript errors | 0 | `tsc --noEmit` | Every commit |
| ESLint errors | 0 | `npm run lint` | Every commit |
| ESLint warnings | ≤ 5 | `npm run lint` | Every merge |
| `any` usage in app code | 0 | `grep -r "any" src` | Every merge |
| Dead code | 0 unused exports | Manual review | Every release |
| Component size | ≤ 150 lines | Manual review | Every PR |

### Responsive Design

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| Mobile layout (375px) | No horizontal scroll | Chrome DevTools | Per page |
| Tablet layout (768px) | No horizontal scroll | Chrome DevTools | Per page |
| Desktop layout (1440px) | No horizontal scroll | Chrome DevTools | Per page |
| Touch targets | ≥ 44×44px | Manual | Per release |

### Functional Correctness

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| Dashboard counts match mock data | Exact match | Manual | Per merge |
| Search returns correct results | 100% match | Manual | Per merge |
| Filter combinations work | All combinations | Manual | Per merge |
| Maintenance due/overdue logic | Correct per date | Manual | Per merge |
| Navigation links work | All links resolve | Manual | Per merge |
| No console errors | 0 errors | Browser console | Per page |

---

## Phase 2 — Backend Quality Metrics

### API Performance

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| p50 latency | < 50ms | Azure Monitor | Continuous |
| p95 latency | < 200ms | Azure Monitor | Continuous |
| p99 latency | < 500ms | Azure Monitor | Continuous |
| Throughput | ≥ 100 req/s | Load test (k6) | Per release |
| Error rate (5xx) | < 0.1% | Azure Monitor | Continuous |

### Database Quality

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| Query time (p95) | < 100ms | `pg_stat_statements` | Weekly |
| Missing indexes | 0 slow queries | `EXPLAIN ANALYZE` | Per release |
| Backup success | 100% | Azure PostgreSQL | Daily |
| RLS policy coverage | 100% of tables | Manual audit | Per release |
| Audit log immutability | 0 write grants | `\dp audit_log` | Per release |

### Test Coverage

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| Unit test coverage | ≥ 80% | `cargo tarpaulin` / `go test -cover` | Per merge |
| Integration test coverage | ≥ 60% | Test suite | Per merge |
| E2E test coverage | Critical paths | Playwright | Per release |
| Flaky tests | 0 | CI history | Weekly |

### Security

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| Dependency vulnerabilities | 0 high/critical | `cargo audit` / `govulncheck` | Every merge |
| Secret leaks | 0 | `gitleaks` | Every commit |
| SQL injection | 0 | Parameterized queries only | Per PR |
| Auth bypass | 0 | RLS tests | Per release |
| Rate limiting | Enforced per role | Load test | Per release |

---

## Documentation Quality Metrics

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| Broken internal links | 0 | Manual / markdown-link-check | Every merge |
| Files with missing headers | 0 | Manual | Every merge |
| Code examples that compile | 100% | Manual | Every release |
| Docs updated with code change | 100% of PRs | PR checklist | Every PR |
| Spelling errors | 0 | VS Code spell checker | Every merge |

---

## Process Quality Metrics

| Metric | Target | Tool | Cadence |
|--------|--------|------|---------|
| Commit message convention compliance | 100% | Manual / commitlint | Every commit |
| PR size | < 500 lines | GitHub diff | Every PR |
| PR review turnaround | < 48h | GitHub | Every PR |
| CI pass rate | ≥ 95% | GitHub Actions | Weekly |
| Build time | < 3 min | Vercel / CI logs | Weekly |

---

## Measurement Plan

### Daily

- Run `npm run lint` and `tsc --noEmit` before every commit.
- Check browser console for errors on every page touched.

### Per Merge

- Lighthouse score ≥ 90 on changed pages.
- Bundle size within budget.
- All functional correctness checks pass.

### Per Release

- Full accessibility audit.
- Full security audit (Phase 2).
- All documentation links valid.
- All quality metrics above pass.

### Weekly (Phase 2)

- Database slow query review.
- CI pass rate review.
- Flaky test review.

---

## Quality Gates

A phase cannot be marked complete until these gates pass:

| Gate | Phase 1 | Phase 2 |
|------|---------|---------|
| TypeScript errors | 0 | 0 |
| ESLint errors | 0 | 0 |
| Lighthouse Performance | ≥ 90 | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 | ≥ 95 |
| Unit test coverage | N/A | ≥ 80% |
| Security audit | N/A | 0 high/critical |
| Documentation complete | Yes | Yes |
| All acceptance criteria met | Yes | Yes |

---

## Reporting

### Weekly status update (in GitHub Issues)
Week <N> Quality Report

Performance:

Lighthouse avg: <score>

Bundle size: <KB>

Code Quality:

TS errors: <count>

ESLint errors: <count>

Functional:

Pages passing manual checks: <n>/<total>

Blockers:

<list or "none">

text

### Phase completion report

At the end of each phase, publish a report in `docs/reports/phase-<N>.md` with:

1. All metrics and their final values
2. Pass/fail against targets
3. Any accepted deviations with justification
4. Lessons learned

---

## Continuous Improvement

After each phase:

1. Review which metrics were hard to hit.
2. Adjust targets for the next phase.
3. Add new metrics if gaps are found.
4. Remove metrics that no longer add value.

Quality metrics are a tool, not a religion. They exist to prevent regressions and to make "done" objective.