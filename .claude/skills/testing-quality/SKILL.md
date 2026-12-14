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

## Quality gate (CI on every PR)
```
typecheck  ->  lint  ->  unit/integration tests  ->  build  ->  e2e (preview URL)  ->  site-lint.mjs  ->  Lighthouse CI (budgets)
```
- Block merge on failures. Keep the pipeline under 10 minutes.
- Lighthouse CI budgets: performance 90, accessibility 95, SEO 100 on mobile.

## Before saying a task is done
- Run the tests that cover the change and report the actual output. If tests were not run, say so.
- Manually check the UI states: loading, empty, error, success, long content, mobile.
