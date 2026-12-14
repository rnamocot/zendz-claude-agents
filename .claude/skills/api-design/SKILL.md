---
name: api-design
description: REST API, server action and webhook design standards. Use when creating or changing any API endpoint, route handler, server action, webhook receiver or public API. Covers URL conventions, status codes, error format, validation, pagination, idempotency, versioning and auth.
---

# API Design

## Conventions
- Resources are plural nouns: `GET /api/projects`, `POST /api/projects`, `GET /api/projects/:id`, `PATCH /api/projects/:id`, `DELETE /api/projects/:id`.
- Nested only one level: `/api/projects/:id/members`.
- JSON in and out, `camelCase` keys, ISO 8601 UTC dates, IDs as strings (cuid2/uuid v7, never auto-increment exposed publicly).
- Version public APIs: `/api/v1/...`.

## Status codes
`200` ok, `201` created (with `Location`), `204` no content, `400` invalid input, `401` not signed in, `403` not allowed, `404` not found (also for resources the user cannot see), `409` conflict, `413` too large, `422` validation failed, `429` rate limited, `500` unexpected.

## Error format (always the same)
```json
{ "error": { "code": "validation_failed", "message": "Email looks incomplete.", "fields": { "email": "Invalid email" }, "requestId": "req_123" } }
```
Never leak stack traces, SQL or internal IDs.

## Every endpoint, in this order
1. Rate limit (`rate-limiting` tiers) 2. Body size cap 3. Auth 4. Schema validation (zod) 5. Authorization (does this user own this resource?) 6. Work 7. Typed response.

## Lists
- Cursor pagination: `?limit=20&cursor=abc`, max `limit` 100, return `{ data, nextCursor }`.
- Filtering and sorting via allow-listed params only.

## Writes
- `Idempotency-Key` header on payment and create endpoints that clients may retry.
- Optimistic concurrency with `updatedAt` or version field for edits that can collide.

## Webhooks (inbound)
- Verify signature first (Stripe `constructEvent`, HMAC compare with `timingSafeEqual`), use raw body.
- Respond `200` fast, process in a queue, dedupe by event ID.

## Server actions (Next.js)
Same rules: validate input with zod, check auth and ownership inside the action, rate limit, return `{ ok, error }` instead of throwing for expected failures.

## Docs
Public APIs get an OpenAPI spec (zod-to-openapi or Hono OpenAPI) and examples.
