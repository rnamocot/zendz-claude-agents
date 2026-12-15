---
name: testing-quality
description: Testing strategy and quality gates for full-stack apps. Use when adding features, fixing bugs, setting up a project, or before release. Covers unit, integration and end-to-end tests (Vitest, Playwright), what to test, visual and accessibility checks, and CI gates.
---

# Testing and Quality

## What to test (priority order)
1. Business logic and calculations (unit, Vitest/Jest/Pest/pytest).
2. API routes and server actions: validation, auth, ownership, rate limit returns 429 (integration, real test DB).
3. Critical user flows end to end (Playwright): sign up, sign in, checkout/payment, main create flow, contact form.
4. Every bug fix gets a regression test that fails before the fix.
Do not chase 100% coverage. Do not test framework internals or trivial getters.

## Playwright essentials
- Run on mobile (iPhone 14) and desktop (1440) projects.
- Use role based locators (`getByRole('button', { name: 'Start free trial' })`).
- Add `@axe-core/playwright` scan on key pages; fail on serious/critical violations.
- Screenshot comparisons only for stable marketing pages.

## Test data
- Factories for every model (Fishery / `@faker-js/faker`, factory_boy, Laravel factories), with traits (`userFactory.admin()`), never shared mutable fixtures.
- Isolation per test: wrap in a transaction and roll back, or reset a per-worker schema. Tests run in parallel without order dependence.
- Seed script for realistic local and preview data (multiple tenants, roles, large lists).

## Large-app suites
- **Authorization matrix**: each resource x role x tenant. Other tenant gets 404, viewer cannot write, removed member loses access.
- **Contract tests**: public API and service-to-service contracts validated against the OpenAPI spec (Schemathesis, Pact, or zod schema checks in tests). Breaking changes fail CI.
- **Migration tests**: run migrations up on a copy of production-shaped data in CI; check backward compatibility with the previous app version.
- **Load tests** (k6, Artillery) on hot endpoints and critical journeys before launches and big changes:
  ```js
  // k6: load/api-projects.js
  import http from 'k6/http';
  import { check } from 'k6';
  export const options = {
    stages: [{ duration: '2m', target: 100 }, { duration: '5m', target: 100 }, { duration: '1m', target: 0 }],
    thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<300'] },
  };
  export default function () {
    const r = http.get(`${__ENV.BASE_URL}/api/projects`, { headers: { Authorization: `Bearer ${__ENV.TOKEN}` } });
    check(r, { 'status 200': (x) => x.status === 200 });
  }
  ```
  Run against staging, never production without approval. Record results and compare to the previous run.
- **Flaky tests**: quarantine with an owner and issue link, fix the root cause (waits on network/UI state instead of timeouts), never add blind retries to hide it.

## Quality gate (CI on every PR)
```
typecheck  ->  lint  ->  unit/integration tests  ->  build  ->  e2e (preview URL)  ->  site-lint.mjs  ->  Lighthouse CI (budgets)
```
- Block merge on failures. Keep the pipeline under 10 minutes (shard e2e, run only affected packages in a monorepo).
- Nightly: full e2e matrix, visual regression, load tests on staging, dependency audit.
- Lighthouse CI budgets: performance 90, accessibility 95, SEO 100 on mobile.

## Before saying a task is done
- Run the tests that cover the change and report the actual output. If tests were not run, say so.
- Manually check the UI states: loading, empty, error, success, long content, mobile.
