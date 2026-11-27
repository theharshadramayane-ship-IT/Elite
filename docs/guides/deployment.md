# Elite — Deployment Guide

## Overview

Phase 1 deploys the Next.js frontend to Vercel (free tier). Phase 2 deploys the Rust/Go backend and PostgreSQL database to Azure. This guide covers both.

---

## Phase 1 — Frontend on Vercel

### Prerequisites

- GitHub repository: `theharshadramayane-ship-IT/Elite`
- Vercel account (free): [vercel.com](https://vercel.com)
- `main` branch is the production branch

### Step 1: Import the repository

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Import Git Repository**
3. Select `theharshadramayane-ship-IT/Elite`
4. Click **Import**

### Step 2: Configure the project

| Setting | Value |
|---------|-------|
| Framework Preset | Next.js (auto-detected) |
| Root Directory | `./` |
| Build Command | `npm run build` (default) |
| Output Directory | `.next` (default) |
| Install Command | `npm install` (default) |
| Node.js Version | 20.x |

### Step 3: Environment variables

Phase 1 needs none. Leave empty.

### Step 4: Deploy

Click **Deploy**. First build takes 1–2 minutes.

**Expected output:**
✓ Build completed
✓ Deployment ready
https://elite-xxxx.vercel.app

text

### Step 5: Verify

Open the Vercel URL. Check:

- [ ] Dashboard loads
- [ ] Asset registry page loads
- [ ] Maintenance page loads
- [ ] No console errors
- [ ] Mobile layout works (375px)

---

## Automatic Deployments

Once connected, Vercel deploys automatically:

| Branch | Environment | URL |
|--------|-------------|-----|
| `main` | Production | `https://elite-xxxx.vercel.app` |
| Any other branch | Preview | `https://elite-git-<branch>-xxxx.vercel.app` |
| Pull request | Preview | Posted as PR comment |

Every push to `main` triggers a production deploy. Every PR gets a preview URL.

---

## Custom Domain (Optional)

1. Vercel dashboard → Project → **Settings** → **Domains**
2. Add your domain (e.g. `elite.yourdomain.com`)
3. Add the DNS records Vercel shows (CNAME or A record)
4. Wait for DNS propagation (5–30 minutes)

Vercel provides automatic HTTPS via Let's Encrypt.

---

## Rollback

If a deploy breaks production:

1. Vercel dashboard → **Deployments**
2. Find the last working deployment
3. Click **⋯** → **Promote to Production**

Rollback takes effect instantly. No rebuild needed.

---

## Phase 2 — Backend on Azure

### Architecture
┌─────────────────────┐
│ Vercel (Frontend) │
│ Next.js 15 │
└──────────┬──────────┘
│ HTTPS
┌──────────▼──────────┐
│ Azure Container │
│ Apps (Rust/Go API) │
└──────────┬──────────┘
│
┌──────────▼──────────┐
│ Azure Database for │
│ PostgreSQL + PostGIS│
└─────────────────────┘

text

### Azure Resources

| Resource | SKU | Monthly Cost (approx) |
|----------|-----|----------------------|
| Container Apps (API) | Consumption | $10–15 |
| Azure PostgreSQL Flexible Server | Burstable B1ms | $25–30 |
| Azure Container Registry | Basic | $5 |
| Azure Monitor | Pay-as-you-go | $5–10 |
| **Total** | | **$45–60** |

### Step 1: Create PostgreSQL

```bash
az postgres flexible-server create \
  --resource-group elite-rg \
  --name elite-db \
  --location centralindia \
  --admin-user eliteadmin \
  --admin-password <strong-password> \
  --sku-name Standard_B1ms \
  --tier Burstable \
  --version 16 \
  --storage-size 32
Enable PostGIS:

sql
CREATE EXTENSION IF NOT EXISTS postgis;
Run the schema from docs/database/schema.md.

Step 2: Build and push the API image
bash
# Rust example
docker build -t elite-api:latest ./backend
docker tag elite-api:latest eliteacr.azurecr.io/elite-api:latest
docker push eliteacr.azurecr.io/elite-api:latest
Step 3: Deploy to Container Apps
bash
az containerapp create \
  --name elite-api \
  --resource-group elite-rg \
  --environment elite-env \
  --image eliteacr.azurecr.io/elite-api:latest \
  --target-port 8080 \
  --ingress external \
  --min-replicas 0 \
  --max-replicas 3 \
  --env-vars DATABASE_URL=<connection-string> JWT_SECRET=<secret>
Step 4: Connect frontend to backend
In Vercel → Settings → Environment Variables:

text
NEXT_PUBLIC_API_URL=https://elite-api.<region>.azurecontainerapps.io
Redeploy the frontend.

Step 5: Verify
bash
curl https://elite-api.<region>.azurecontainerapps.io/api/assets
Expected: JSON list of assets.

CI/CD with GitHub Actions
Frontend (Vercel handles this automatically)
No workflow needed. Vercel builds on every push.

Backend (Phase 2)
Create .github/workflows/api.yml:

yaml
name: API CI/CD

on:
  push:
    branches: [main]
    paths: ["backend/**"]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: docker/login-action@v3
        with:
          registry: eliteacr.azurecr.io
          username: ${{ secrets.ACR_USERNAME }}
          password: ${{ secrets.ACR_PASSWORD }}
      - uses: docker/build-push-action@v5
        with:
          context: ./backend
          push: true
          tags: eliteacr.azurecr.io/elite-api:${{ github.sha }}
      - uses: azure/container-apps-deploy-action@v1
        with:
          resourceGroup: elite-rg
          containerAppName: elite-api
          imageToDeploy: eliteacr.azurecr.io/elite-api:${{ github.sha }}
Secrets to add in GitHub → Settings → Secrets:

Secret	Value
ACR_USERNAME	Azure Container Registry username
ACR_PASSWORD	Azure Container Registry password
AZURE_CREDENTIALS	Service principal JSON
Environment Matrix
Environment	Frontend	Backend	Database
Local	localhost:3000	localhost:8080	Docker Postgres
Preview	Vercel preview URL	Azure staging app	Azure staging DB
Production	Vercel custom domain	Azure production app	Azure production DB
Monitoring
Layer	Tool
Frontend uptime	Vercel Analytics
Frontend errors	Vercel Logs
Backend uptime	Azure Monitor
Backend errors	Azure Application Insights
Database	Azure PostgreSQL metrics
Alerts:

API 5xx rate > 1% for 5 minutes → email

DB CPU > 80% for 10 minutes → email

Frontend build failure → GitHub notification

Troubleshooting
Problem	Fix
Vercel build fails on npm install	Check package-lock.json is committed
Module not found on Vercel	Check import aliases in tsconfig.json
API 502 on Azure	Check Container App logs, verify port 8080
DB connection timeout	Add Container App outbound IP to PostgreSQL firewall
CORS error	Add frontend origin to API CORS allowlist
Security Checklist
□ .env files never committed
□ PostgreSQL requires SSL
□ JWT secret is 32+ random bytes
□ Container runs as non-root user
□ API rate limiting enabled
□ HTTPS enforced on all domains
□ Database backups enabled (7-day retention)
