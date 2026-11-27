# Elite — SPM Resource and Cost Plan

## Overview

Elite is built by a solo developer with a zero-budget Phase 1. Phase 2 adds a small monthly cost for Azure hosting. This document lists every resource, its cost, and the plan for scaling the team.

---

## Phase 1 — Frontend (Current)

### Human Resources

| Role | Who | Hours per week | Cost |
|------|-----|----------------|------|
| Developer | Harshad Ramayane | 15–20 | ₹0 |
| Reviewer | Self-review | 2 | ₹0 |
| **Total** | | **17–22** | **₹0** |

### Tools and Services

| Resource | Plan | Cost | Notes |
|----------|------|------|-------|
| Next.js | Open source | Free | MIT license |
| TypeScript | Open source | Free | Apache 2.0 |
| Tailwind CSS | Open source | Free | MIT |
| shadcn/ui | Open source | Free | MIT |
| Lucide React | Open source | Free | ISC |
| VS Code | Free | Free | — |
| Git | Open source | Free | GPL |
| GitHub | Free | Free | Unlimited public/private repos |
| Vercel | Hobby (free) | Free | 100 GB bandwidth/month |
| **Total** | | **₹0/month** | |

### Phase 1 Total Cost

**₹0.** Every tool is free or open source.

---

## Phase 2 — Backend (Planned)

### Human Resources

| Role | Who | Hours per week | Cost |
|------|-----|----------------|------|
| Developer (frontend + backend) | Harshad Ramayane | 25–30 | ₹0 |
| **Total** | | **25–30** | **₹0** |

### Infrastructure

| Resource | SKU | Monthly Cost (USD) | Monthly Cost (INR approx) |
|----------|-----|--------------------|---------------------------|
| Azure Container Apps (API) | Consumption | $10–15 | ₹850–1,275 |
| Azure PostgreSQL Flexible Server | Burstable B1ms | $25–30 | ₹2,125–2,550 |
| Azure Container Registry | Basic | $5 | ₹425 |
| Azure Monitor + Log Analytics | Pay-as-you-go | $5–10 | ₹425–850 |
| Domain name | Annual / 12 | $1 | ₹85 |
| **Total** | | **$46–61** | **₹3,910–5,185** |

### Phase 2 Total Cost

**~$50/month (~₹4,250/month).**

Cost optimization:
- Container Apps scale to zero when idle → lower cost.
- PostgreSQL Burstable tier is enough for < 10k assets.
- Azure free credits ($200 for 30 days) cover the first month.

---

## Phase 3 — Polish (Planned)

### Human Resources

| Role | Who | Hours per week | Cost |
|------|-----|----------------|------|
| Developer | Harshad Ramayane | 20–25 | ₹0 |
| Designer (optional) | Freelance | 5 | ₹5,000 one-time |

### Additional Infrastructure

| Resource | Monthly Cost |
|----------|--------------|
| Redis cache (Azure Cache) | ~$10 |
| Sentry (error tracking) | ~$26 (Team plan) |
| **Phase 3 total** | **~$86/month (~₹7,300/month)** |

---

## Phase 4 — Scale (Planned)

### Human Resources

| Role | Count | Monthly Cost |
|------|-------|--------------|
| Frontend developer | 1 | ₹40,000 |
| Backend developer (Rust/Go) | 1 | ₹50,000 |
| QA engineer | 1 | ₹30,000 |
| Project manager | 1 | ₹40,000 |
| **Total** | **4** | **₹1,60,000/month** |

### Infrastructure

| Resource | Monthly Cost |
|----------|--------------|
| Azure (scaled) | ~$200 |
| Monitoring + backups | ~$50 |
| **Total infrastructure** | **~$250/month (~₹21,250/month)** |

### Phase 4 Total

**~₹1,81,250/month.** Only relevant if Elite becomes a funded product.

---

## Cost Summary Across Phases

| Phase | Duration | Monthly Cost | Total Cost |
|-------|----------|--------------|------------|
| Phase 1 | 2–3 weeks | ₹0 | ₹0 |
| Phase 2 | 3–4 weeks | ~₹4,250 | ~₹17,000 |
| Phase 3 | 2–3 weeks | ~₹7,300 | ~₹22,000 |
| Phase 4 | Ongoing | ~₹1,81,250 | Ongoing |
| **Cumulative (Phases 1–3)** | | | **~₹39,000** |

Phases 1–3 cost less than ₹40,000 in total. Phase 4 is only needed if the product is funded and scaling.

---

## Resource Allocation by Week (Phase 1)

| Week | Focus | Hours |
|------|-------|-------|
| Week 1 | Documentation, project setup | 15 |
| Week 2 | Asset registry, dashboard | 20 |
| Week 3 | Asset detail, maintenance, deploy | 20 |
| **Total** | | **55 hours** |

---

## Tools and Alternatives

Every paid or vendor-specific tool has a free or self-hostable alternative.

| Current choice | Free alternative | Why we chose the current one |
|----------------|------------------|------------------------------|
| Vercel | Self-host on a VPS | Zero-config deploys, free tier |
| Azure Container Apps | Docker + Docker Compose on a VPS | Managed scaling, free credits |
| Azure PostgreSQL | Self-hosted PostgreSQL | Managed backups, PostGIS support |
| Sentry | Self-hosted GlitchTip | Better UI, free tier |

If cost becomes a problem, switch to the alternative. The code does not change.

---

## Budget Approval

| Phase | Approver | Status |
|-------|----------|--------|
| Phase 1 | Developer (self) | Approved |
| Phase 2 | Developer (self) | Pending |
| Phase 3 | Developer (self) | Pending |
| Phase 4 | Future investor or client | Not applicable |

Phase 2 begins only after Phase 1 is complete and the developer approves the monthly cost.

---

## Funding Options (Future)

If Elite becomes a product:

1. **Government pilot** — One department pays for a 3-month pilot.
2. **Grant** — Digital India / Smart City grants for civic tech.
3. **SaaS subscription** — ₹5,000/month per department.
4. **Open core** — Free core, paid enterprise features (SSO, audit exports).

None of these are needed for Phases 1–3.

---

## Resource Risks

| Risk | Mitigation |
|------|------------|
| Developer unavailable (illness, life) | Document everything; phases are sequential |
| Azure costs exceed budget | Scale to zero; use free credits; switch to VPS |
| Free tier limits hit (Vercel) | Upgrade to Pro ($20/month) or self-host |
| Dependency on one cloud | Portable stack; no proprietary SDKs |

See `docs/spm/risk-plan.md` for full risk register.