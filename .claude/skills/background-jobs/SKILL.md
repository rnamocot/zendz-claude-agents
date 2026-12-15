---
name: background-jobs
description: Background jobs, queues, scheduled tasks and event processing. Use when work is slow, retryable or should not block a request: sending emails, webhooks, imports/exports, reports, media processing, AI calls, syncing with third parties, cron jobs, fan-out notifications.
---

# Background Jobs and Queues

## Rule of thumb
If it takes more than ~300ms, calls a third party, can fail and be retried, or fans out to many users, it goes in a queue. The request returns `202 Accepted` (or optimistic UI) and the job does the work.

## Tool choice
| Situation | Use |
|---|---|
| Node + Redis available, long-running workers | BullMQ |
| Serverless (Vercel/Netlify), durable steps | Inngest, Trigger.dev, Upstash QStash |
| AWS | SQS + Lambda or ECS workers |
| Postgres only, moderate volume | pg-boss, Graphile Worker |
| Laravel | Laravel Queues + Horizon |
| Python | Celery, Dramatiq, RQ |

## Job design rules
- **Idempotent**: running a job twice must be safe. Use an idempotency key (`email:welcome:user_123`), upserts, or a processed-events table.
- **Small payloads**: pass IDs, not whole objects. Re-read fresh data inside the job.
- **Retries** with exponential backoff and jitter (for example 5 attempts: 10s, 1m, 5m, 30m, 2h). Do not retry on validation errors; fail fast.
- **Dead-letter queue** for jobs that exhaust retries, with alerting and a replay tool.
- **Timeouts** on every job and every external call inside it.
- **Concurrency limits** per queue and per tenant so one big customer cannot starve others. Respect third-party rate limits with a limiter on the queue.
- **Priority queues**: `critical` (password reset, payments), `default`, `bulk` (exports, digests).
- Separate worker processes from web processes; scale them independently.

## Scheduled jobs (cron)
- One scheduler instance (or a distributed lock) so cron jobs do not run twice when scaled.
- Jobs process in batches with cursors, never "load all rows".
- Record last run, duration and outcome; alert if a schedule misses.

## Events and the outbox pattern
To avoid "DB saved but event lost": write the event to an `outbox` table in the same transaction as the data change, then a relay publishes it to the queue and marks it sent. Consumers dedupe by event ID.

## Long workflows
Model multi-step flows (onboarding, imports, billing retries) as durable workflows (Inngest steps, Temporal, Trigger.dev) with saved state per step, not one giant job.

## Observability
Queue depth, job duration p95, failure rate, DLQ size, age of oldest job. Alert when queue depth or oldest job age keeps growing. Show users progress for long jobs (status table + polling or real-time updates).
