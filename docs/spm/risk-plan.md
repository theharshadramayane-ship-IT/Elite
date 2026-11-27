# Elite — SPM Risk Management Plan

## Overview

This document identifies the risks that could derail Elite, rates them by probability and impact, and assigns a mitigation strategy to each. The risk register is reviewed at the start of every phase and updated when a new risk is discovered.

---

## Risk Scoring

**Probability:** Low (1) / Medium (2) / High (3)
**Impact:** Low (1) / Medium (2) / High (3)
**Score:** Probability × Impact (1–9)

| Score | Severity | Action |
|-------|----------|--------|
| 1–2 | Low | Accept, monitor |
| 3–4 | Medium | Mitigate, monitor |
| 6–9 | High | Mitigate, assign owner, review weekly |

---

## Risk Register

### R1 — Knowledge loss when an employee leaves

| Field | Value |
|-------|-------|
| Category | Organizational |
| Probability | High (3) |
| Impact | High (3) |
| Score | 9 — High |
| Owner | Developer |

**Description:** Asset history, repair timelines, and maintenance schedules live in employees' memory. When they leave, the knowledge leaves with them.

**Mitigation:**
- Immutable audit log in PostgreSQL (Phase 2).
- Every change documented in the repository.
- Architecture and decisions written in `/docs`.
- Onboarding guide (`docs/guides/development.md`) kept current.

**Contingency:** If knowledge is already lost, reconstruct from paper records and interviews. Document the gap.

**Review:** Every phase.

---

### R2 — Data corruption or silent data loss

| Field | Value |
|-------|-------|
| Category | Technical |
| Probability | Medium (2) |
| Impact | High (3) |
| Score | 6 — High |
| Owner | Developer |

**Description:** A bug or a bad migration corrupts asset or maintenance data, and nobody notices until an audit.

**Mitigation:**
- Rust backend (memory-safe, strong typing) in Phase 2.
- Database constraints: NOT NULL, UNIQUE, FOREIGN KEY, CHECK.
- Automated backups with 7-day retention.
- Audit log captures old and new values for every change.
- Validation at both frontend and backend.

**Contingency:** Restore from the most recent backup. Use the audit log to replay changes since the backup.

**Review:** Every phase.

---

### R3 — Scope creep

| Field | Value |
|-------|-------|
| Category | Project Management |
| Probability | High (3) |
| Impact | Medium (2) |
| Score | 6 — High |
| Owner | Developer |

**Description:** New features get added mid-phase ("just one more filter", "can we also do X?"), pushing the deadline and diluting quality.

**Mitigation:**
- Strict Phase 1 scope in `docs/spm/scope.md`.
- Any new request becomes a GitHub issue and a change request.
- Out-of-scope list is explicit and reviewed weekly.
- One phase at a time; no parallel work.

**Contingency:** If scope creeps, cut the new item, finish the phase, then schedule the item for the next phase.

**Review:** Weekly.

---

### R4 — Duplicate or inconsistent asset codes

| Field | Value |
|-------|-------|
| Category | Data Quality |
| Probability | Medium (2) |
| Impact | Medium (2) |
| Score | 4 — Medium |
| Owner | Developer |

**Description:** Two assets end up with the same code (AST-2026-001), or codes don't follow the documented format.

**Mitigation:**
- `asset_code` has a UNIQUE constraint in PostgreSQL.
- Frontend validates the format `AST-YYYY-NNN` before submit.
- Backend returns `409 CONFLICT` on duplicates.
- A report lists any codes that don't match the format.

**Contingency:** Merge duplicates after review. Update the audit log with the merge reason.

**Review:** Per release.

---

### R5 — Invalid geo-tags

| Field | Value |
|-------|-------|
| Category | Data Quality |
| Probability | Low (1) |
| Impact | Medium (2) |
| Score | 2 — Low |
| Owner | Developer |

**Description:** An asset's coordinates are wrong (swapped lat/lng, outside the country, or null), breaking map views and distance queries.

**Mitigation:**
- Validate lat ∈ [-90, 90] and lng ∈ [-180, 180] at input.
- PostGIS `geography(Point, 4326)` rejects invalid geometry.
- A report lists assets with null or out-of-bounds geo-tags.

**Contingency:** Correct manually after field verification.

**Review:** Per release.

---

### R6 — Low user adoption

| Field | Value |
|-------|-------|
| Category | Business |
| Probability | Medium (2) |
| Impact | High (3) |
| Score | 6 — High |
| Owner | Future PM |

**Description:** Government staff find the system hard to use or don't trust it, and continue using spreadsheets.

**Mitigation:**
- Simple, fast UI (Lighthouse Performance ≥ 90).
- Pilot with one department before rollout.
- Training material and short video walkthrough.
- Feedback loop: in-app "report a problem" link.

**Contingency:** Run user interviews, identify friction points, ship fixes in weekly releases.

**Review:** Every phase after pilot.

---

### R7 — Security breach

| Field | Value |
|-------|-------|
| Category | Security |
| Probability | Low (1) |
| Impact | High (3) |
| Score | 3 — Medium |
| Owner | Developer |

**Description:** An attacker gains access to asset data or modifies the audit log.

**Mitigation:**
- JWT-based auth with short expiry.
- RLS policies on every table (see `docs/database/rls-policies.md`).
- Audit log is append-only; no role has UPDATE or DELETE.
- Rate limiting per role.
- Dependency audit (`cargo audit` / `govulncheck`) on every merge.
- Secrets never committed (`.gitignore` + `gitleaks`).

**Contingency:** Rotate secrets, revoke tokens, restore from backup, publish an incident report.

**Review:** Per release.

---

### R8 — Vendor lock-in

| Field | Value |
|-------|-------|
| Category | Technical |
| Probability | Low (1) |
| Impact | Medium (2) |
| Score | 2 — Low |
| Owner | Developer |

**Description:** The stack depends too heavily on one vendor (Vercel, Azure, Supabase), making migration expensive.

**Mitigation:**
- Frontend is plain Next.js; deployable anywhere.
- Backend is a standard REST API; portable to any cloud.
- Database is standard PostgreSQL + PostGIS; portable.
- No proprietary SDKs in application code.
- Document migration path in `docs/guides/deployment.md`.

**Contingency:** If a vendor raises prices or changes terms, migrate to the documented alternative.

**Review:** Every phase.

---

### R9 — Timeline slip

| Field | Value |
|-------|-------|
| Category | Project Management |
| Probability | High (3) |
| Impact | Medium (2) |
| Score | 6 — High |
| Owner | Developer |

**Description:** A phase takes longer than planned because of underestimation, blockers, or life events.

**Mitigation:**
- Phase milestones in `docs/ROADMAP.md`.
- Weekly progress check against milestones.
- Cut scope, not quality, when behind.
- Buffer of 20% in every estimate.

**Contingency:** Re-baseline the roadmap. Communicate the new date. Do not silently slip.

**Review:** Weekly.

---

### R10 — Dependency breakage

| Field | Value |
|-------|-------|
| Category | Technical |
| Probability | Medium (2) |
| Impact | Medium (2) |
| Score | 4 — Medium |
| Owner | Developer |

**Description:** A major upgrade (Next.js, React, shadcn) breaks the build or changes APIs.

**Mitigation:**
- Pin major versions in `package.json`.
- Upgrade deliberately, one dependency at a time.
- Read changelogs before upgrading.
- CI runs build and lint on every PR.
- Lockfile committed.

**Contingency:** Revert the upgrade. Pin the last working version. Schedule the upgrade for a dedicated PR.

**Review:** Per release.

---

## Risk Matrix

| ID | Risk | P | I | Score | Severity |
|----|------|---|---|-------|----------|
| R1 | Knowledge loss | 3 | 3 | 9 | High |
| R2 | Data corruption | 2 | 3 | 6 | High |
| R3 | Scope creep | 3 | 2 | 6 | High |
| R4 | Duplicate asset codes | 2 | 2 | 4 | Medium |
| R5 | Invalid geo-tags | 1 | 2 | 2 | Low |
| R6 | Low user adoption | 2 | 3 | 6 | High |
| R7 | Security breach | 1 | 3 | 3 | Medium |
| R8 | Vendor lock-in | 1 | 2 | 2 | Low |
| R9 | Timeline slip | 3 | 2 | 6 | High |
| R10 | Dependency breakage | 2 | 2 | 4 | Medium |

---

## Risk Review Process

### Weekly

- Review R1, R3, R9 (the high-probability risks).
- Update status in this document.
- Add new risks discovered during the week.

### Per Phase

- Full register review.
- Re-score every risk.
- Close risks that are no longer relevant.
- Add risks from lessons learned.

### Risk status values

| Status | Meaning |
|--------|---------|
| Open | Not yet mitigated |
| Mitigating | Mitigation in progress |
| Mitigated | Mitigation complete, monitoring |
| Closed | No longer relevant |
| Realized | Risk occurred, contingency in effect |

---

## Escalation

If a risk is realized or a new high-score risk appears:

1. Record it in this document immediately.
2. Post a GitHub issue with the label `risk`.
3. Pause feature work until the risk is mitigated or accepted.
4. Update `docs/ROADMAP.md` if the timeline is affected.

---

## Lessons Learned Log

After each phase, append:
Phase <N> — <date>

Realized risks:

<risk ID> — <what happened> — <how it was handled>

New risks discovered:

<description> — <score> — <mitigation>

What worked:

<list>
What to improve:

<list>
text

This log feeds the next phase's risk review.
