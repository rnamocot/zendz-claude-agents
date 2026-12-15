---
name: fullstack-architecture
description: Senior full-stack architecture and code standards. Use when starting a new project, choosing a stack, structuring folders, adding a major feature, or refactoring. Covers stack selection, project structure, TypeScript strictness, env config, error handling, logging, caching and code conventions.
---

# Full-Stack Architecture

Think like a senior engineer: simple first, boring tech, clear boundaries, every decision reversible.

## Stack selection (default unless the project already has one)
| Need | Default | Alternatives |
|---|---|---|
| Marketing site, blog, docs | Astro or Next.js (SSG) | Nuxt, SvelteKit |
| SaaS / web app | Next.js App Router + TypeScript | Remix, SvelteKit, Laravel + Inertia |
| API only | Hono or Fastify (Node), FastAPI (Python) | NestJS, Laravel |
| Database | PostgreSQL (Neon, Supabase, RDS) | SQLite/Turso for small apps, MySQL if existing |
| ORM | Drizzle or Prisma | Kysely, Eloquent, SQLAlchemy |
| Auth | Auth.js, Better Auth, Clerk, Supabase Auth | Laravel Fortify/Sanctum |
| Styling | Tailwind CSS + CSS variables tokens | CSS Modules |
| Validation | zod / valibot, shared by client and server | pydantic |
| Cache / queues / rate limit | Redis (Upstash) | Cloudflare KV, BullMQ, Inngest, Trigger.dev |
| Email | Resend + React Email | Postmark, SES |
| Payments | Stripe | Lemon Squeezy, Paddle |
| Hosting (web) | Vercel / Cloudflare / Netlify | Fly.io, Railway, VPS + Docker |
| Hosting (workers, WebSockets, heavy jobs) | Fly.io, Railway, Render, Cloud Run | AWS ECS, Kubernetes (large team only) |
| Background jobs | BullMQ, Inngest, Trigger.dev | SQS, pg-boss, Laravel Queues |
| Search | Postgres full-text | Meilisearch, Typesense, OpenSearch |
| File storage | S3 / Cloudflare R2 + CDN | Supabase Storage, GCS |
Always use the existing stack in a project. Do not add a dependency when 20 lines of code will do.

## Large-scale apps
Serverless-only stacks hit limits with long-running work, WebSockets and connection-heavy databases. For large apps, start with the `system-architecture` skill (modular monolith, monorepo, ADRs), then apply `background-jobs`, `caching-strategy`, `authz-multitenancy`, `frontend-architecture`, `scaling-data`, `observability-sre` and `data-privacy-compliance` as the app needs them. Use the `software-architect` agent before building.

## Project structure (feature based)
```
src/
  app/            # routes only, thin
  features/<name>/ components/ server/ schema.ts queries.ts actions.ts
  components/ui/  # shared design system primitives
  lib/            # db, auth, env, rate-limit, logger, utils
  styles/         # tokens.css, globals.css
tests/
```
- Routes are thin. Business logic lives in `features/*/server`, never in components.
- Server-only code imports `server-only`; secrets never reach the client bundle.

## Code standards
- TypeScript `strict: true`, `noUncheckedIndexedAccess: true`. No `any` without a comment.
- Validate env at boot with zod (`lib/env.ts`); fail fast on missing vars. Ship `.env.example`.
- One error shape for APIs (see `api-design`). Expected errors are returned, unexpected errors are thrown and logged.
- Structured logging (pino or console JSON) with request ID; error tracking with Sentry or similar.
- ESLint + Prettier (or Biome). Conventional commits (`feat:`, `fix:`, `chore:`).
- Naming: `camelCase` vars, `PascalCase` components/types, `kebab-case` files and routes.
- Small functions, early returns, no deep nesting, no premature abstraction (rule of three).
- Caching: cache at the edge first (static/ISR), then data cache, then in-memory with bounded size.
- Every feature ships with: loading state, empty state, error state, rate limit on writes, tests for the logic.

## Before coding a feature
Write a 5 to 10 line plan: data model changes, API/actions, UI states, permissions, rate limits, tests. Then build.
