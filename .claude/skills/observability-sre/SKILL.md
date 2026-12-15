---
name: observability-sre
description: Observability and site reliability for production apps: logs, metrics, tracing with OpenTelemetry, SLOs and alerting, incident response, runbooks, feature flags, canary and blue-green deploys, rollbacks, capacity and cost. Use when preparing for production scale, adding monitoring, handling outages or planning safe releases.
---

# Observability and SRE

## Three signals
- **Logs**: structured JSON (pino, structlog), fields `level, msg, requestId, traceId, userId, orgId, route, durationMs`. No secrets or personal data. Centralized (Better Stack, Datadog, Grafana Loki, Axiom).
- **Metrics**: RED per endpoint (Rate, Errors, Duration p50/p95/p99), USE per resource (CPU, memory, DB connections, queue depth). Prometheus/Grafana, Datadog or host metrics.
- **Traces**: OpenTelemetry SDK, propagate `traceparent` across web, API, jobs and third-party calls. Sample (for example 10%, 100% on errors).
- **Errors**: Sentry (front and back) with releases and source maps.
- **Real users**: Core Web Vitals from the field.

## SLOs and alerts
- Define per critical journey: "99.9% of API requests succeed", "p95 latency under 300ms", "checkout succeeds 99.95%".
- Error budget = 100% minus SLO. Burn fast, freeze risky releases.
- Alert on symptoms users feel (error rate, latency, SLO burn rate), not on every CPU spike. Every alert links to a runbook and is actionable; delete noisy alerts.
- Health endpoints: `/healthz` (process up) and `/readyz` (dependencies ok).

## Safe releases
- **Feature flags** (PostHog, GrowthBook, LaunchDarkly, Unleash, or a flags table): ship code dark, enable per tenant/percentage, kill switch for risky features. Remove flags after rollout.
- **Progressive delivery**: canary (5% then 25% then 100%) or blue-green, with automatic rollback on error spikes.
- **Rollback in one command**, practiced. Database migrations are backward compatible (expand, migrate, contract) so code can roll back.
- Deploy small and often; no Friday evening big-bang releases.

## Incident response
1. Detect (alert or report) and declare an incident with a severity (SEV1 to SEV3).
2. Assign an incident lead; one channel; status page update within 15 minutes for user-facing issues.
3. Mitigate first (roll back, flag off, scale up, block abuse), fix root cause later.
4. Blameless post-mortem within 5 days: timeline, impact, root cause, what went well, action items with owners.

## Runbooks (`docs/runbooks/*.md`)
One per alert/system: symptoms, dashboards, likely causes, step-by-step mitigation, escalation contacts.

## Resilience
Timeouts on every network call, retries with backoff only for safe/idempotent operations, circuit breakers for flaky dependencies, graceful degradation (show cached data, disable a widget), bulkheads (separate pools for critical vs bulk work).

## Capacity and cost
Load test before launches (see `testing-quality`), autoscaling rules with min/max, DB connection budgets, monthly cost review per service, budgets and alerts in the cloud account.
