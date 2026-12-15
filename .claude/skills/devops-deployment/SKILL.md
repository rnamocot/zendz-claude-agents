---
name: devops-deployment
description: Deployment, CI/CD, environments, monitoring and production readiness. Use when deploying a site or app, setting up GitHub Actions, configuring domains, DNS, environment variables, Docker, monitoring, backups or a production launch checklist.
---

# DevOps and Deployment

## Environments
`local` -> `preview` (every PR, noindex, separate DB branch) -> `production`. Never share production DB or secrets with preview.

## CI/CD (GitHub Actions)
- On PR: install with cache, typecheck, lint, test, build, site-lint, e2e against preview.
- On merge to `main`: migrate DB, deploy, smoke test, notify.
- Secrets in GitHub/hosting secret stores, never in the repo. Pin action versions.

## Domain and edge
- Apex + www with one canonical (301 the other). HTTPS + HSTS.
- Cloudflare or host CDN in front; cache static assets 1 year immutable; HTML with `stale-while-revalidate`.
- Email DNS: SPF, DKIM, DMARC (`p=quarantine` after monitoring).

## Docker (when self-hosting)
Multi-stage builds, non-root user, `node:20-alpine` or distroless, healthcheck, `.dockerignore`, env injected at runtime.

## Infrastructure as code (large apps)
- Everything outside the hosting platform (DNS, buckets, queues, databases, IAM, monitors) is defined in Terraform/OpenTofu, Pulumi or SST, reviewed in PRs, applied from CI. No manual production changes.
- Separate state and accounts/projects per environment. Remote state with locking.

## Release strategies
- Small, frequent deploys behind **feature flags** (see `observability-sre`).
- **Canary** (5%, 25%, 100% with automatic rollback on error/latency spikes) or **blue-green** for container platforms (ECS, Kubernetes, Fly, Cloud Run traffic splitting).
- **Rollback** is one command or one click and is tested. Keep the previous build ready.
- Migrations follow expand, migrate, contract (see `scaling-data`) so any release can roll back safely.

## Scaling the runtime
- Web and worker processes scale separately. Autoscale on CPU plus request latency or queue depth, with min instances for warm capacity and max to cap cost.
- Stateless app servers: sessions, uploads, cache and rate limit counters live in shared stores.
- Platform guide: Vercel/Netlify for web, plus a container platform (Fly.io, Railway, Render, Cloud Run, ECS) for long-running workers, WebSockets and heavy jobs. Kubernetes only with a team that can run it.

## Observability
- Error tracking (Sentry), uptime checks (Better Stack, UptimeRobot) on home + health endpoint + API.
- Structured logs with request IDs; alerts on 5xx rate and 429 spikes.
- Real user Core Web Vitals (Vercel Speed Insights or web-vitals to analytics).

## Production launch checklist
- [ ] Env vars set and validated, `.env.example` updated
- [ ] DB migrations applied, backups + restore tested
- [ ] Rate limits and security headers active
- [ ] `robots.txt` allows production, preview is noindex
- [ ] Sitemap submitted to Google Search Console and Bing Webmaster Tools
- [ ] Analytics and conversion events firing (see `analytics-tracking`)
- [ ] 404/500 pages, favicon, OG image, legal pages live
- [ ] Error tracking and uptime alerts on
- [ ] Lighthouse mobile run on production URL
