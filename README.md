# Elite — Government Asset Management System

A production-ready, frontend-first government asset management system built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui. Designed for centralized asset tracking, proactive maintenance scheduling, audit trails, and geo-tagged asset registry.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Project Overview

Elite solves a documented government problem: assets ka record nahi hota, knowledge employees ke saath chala jata hai, aur maintenance reactive hai.

Elite provides:

- **Centralized Asset Registry** — Unique ID, geo-tag, lifecycle stages
- **Dashboard** — Total assets, condition breakdown, maintenance due
- **Asset Detail View** — Full lifecycle history
- **Maintenance Scheduler** — Proactive alerts
- **Search & Filter** — By location, type, condition

> Backend (Rust/Go + PostgreSQL) will be integrated in Phase 2.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Data (Phase 1) | Mock JSON |
| Data (Phase 2) | Rust/Go + PostgreSQL |
| Deployment | Vercel |

---

## Project Structure
elite/
├── src/
│ ├── app/
│ │ ├── assets/
│ │ │ └── [id]/
│ │ ├── maintenance/
│ │ ├── layout.tsx
│ │ └── page.tsx
│ ├── components/
│ │ ├── assets/
│ │ └── ui/
│ ├── data/
│ └── lib/
├── docs/
├── public/
└── package.json

text

---

## Getting Started

```bash
npm install
npm run dev
Open http://localhost:3000

Roadmap
☑ Project setup
☑ UI component library
□ Asset registry page
□ Dashboard
□ Asset detail view
□ Maintenance scheduler
□ Search & filter
□ Rust/Go backend
□ PostgreSQL integration
□ Vercel deployment
Documentation
Architecture

Database Schema

API Design

SPM Plan

Author
Harshad Ramayane

GitHub: @theharshadramayane-ship-IT

License
MIT License — see LICENSE for details.


## Roadmap
- [x] Project setup
- [x] UI component library
- [x] Asset registry page
- [ ] Dashboard
- [ ] Asset detail view
- [x] Maintenance scheduler
- [ ] Search & filter
- [ ] Rust/Go backend
- [ ] PostgreSQL integration
- [ ] Vercel deployment