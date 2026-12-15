---
name: system-architecture
description: System architecture for large-scale apps. Use when designing a new large app, planning a major feature or rewrite, choosing between modular monolith and services, setting up a monorepo, defining module boundaries, writing architecture decision records (ADRs), or reviewing scalability of a design.
---

# System Architecture (large scale)

Default to a **modular monolith**. Split into services only when a module has a real, measured reason. Most "microservices" problems are self-inflicted.

## Start every large design with
1. **Requirements**: users, traffic (requests/sec average and peak), data size and growth, latency targets (p95), availability target, regions, compliance.
2. **Back-of-envelope math**: storage per year, writes/sec, read/write ratio, bandwidth. Write the numbers down.
3. **Core flows**: the 3 to 5 flows that matter most, drawn as sequence steps.
4. **Data model** and ownership: which module owns which tables.
5. **Failure modes**: what happens when DB, cache, queue, a third-party API or a region is down.

## Modular monolith rules
- Split by business capability (`billing`, `accounts`, `projects`, `notifications`), not by technical layer.
- Each module has a public interface (`modules/billing/index.ts`) and private internals. Other modules import only the public interface. Enforce with ESLint `no-restricted-imports` or dependency-cruiser.
- A module owns its tables. Other modules never query them directly; they call the module or react to its events.
- Cross-module side effects go through domain events (`invoice.paid`) and the job queue (see `background-jobs`), not direct calls chains.

## When to extract a service (need at least one)
- Very different scaling profile (CPU-heavy media processing, ML inference).
- Different runtime or language is clearly better.
- Separate team needs independent deploys and the boundary is stable.
- Isolation for security or compliance.
Never split just for "cleanliness". Each service adds deploys, network failures, tracing, versioning and data consistency work.

## Monorepo (Turborepo or Nx with pnpm workspaces)
```
apps/web          # Next.js app + marketing
apps/api          # API / workers if separate
apps/worker       # background jobs
packages/ui       # design system components + tokens
packages/db       # schema, migrations, client
packages/config   # eslint, tsconfig, tailwind presets
packages/shared   # zod schemas, types, utils
```
Remote caching for builds, affected-only CI (`turbo run test --filter=...[origin/main]`), shared configs, changesets for versioned packages.

## Scaling path (do the next step only when metrics demand it)
1. Single app + managed Postgres + CDN + Redis.
2. Background workers separate from web, cache hot reads.
3. Read replicas, connection pooling, horizontal web scaling behind a load balancer.
4. Search engine, object storage + CDN for media, analytics DB separate from OLTP.
5. Partitioning, extracting high-load modules, multi-region reads.

## Architecture Decision Records
Every significant decision gets `docs/adr/NNNN-title.md`:
```
# 0007 Use BullMQ for background jobs
Status: accepted | Date: 2026-12-15
Context: what forces the decision (numbers, constraints)
Decision: what we chose
Alternatives: what we rejected and why
Consequences: trade-offs, follow-ups, how to revisit
```

## Deliverable for a design task
Requirements + estimates, diagram (Mermaid), modules and data ownership, API/event list, scaling and failure plan, ADRs for key choices, phased build plan.
