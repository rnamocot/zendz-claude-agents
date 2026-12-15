---
name: caching-strategy
description: Multi-layer caching for large-scale apps: CDN/edge, HTTP cache headers, framework data cache, Redis application cache, in-process cache, and invalidation. Use when pages or APIs are slow, database load is high, traffic is growing, or when adding any cache.
---

# Caching Strategy

Cache from the outside in. The cheapest request is the one that never reaches your server.

## Layers
| Layer | What | How |
|---|---|---|
| 1. Browser | hashed static assets | `Cache-Control: public, max-age=31536000, immutable` |
| 2. CDN / edge | marketing pages, public API reads, images | `s-maxage=60, stale-while-revalidate=600`, SSG/ISR, Cloudflare cache rules |
| 3. Framework data cache | fetches and queries per route | Next.js `unstable_cache`/`"use cache"` with tags, `revalidateTag()` on writes |
| 4. Shared app cache | hot DB reads, computed results, sessions, rate limits | Redis / Valkey / Upstash |
| 5. In-process | tiny, very hot, rarely changing (config, feature flags) | bounded LRU with TTL, per instance |
| 6. Database | query plans, materialized views for heavy aggregates | refresh on schedule or on change |

Never cache private, per-user responses at the CDN. Mark them `Cache-Control: private, no-store` and vary correctly.

## Patterns
- **Cache-aside** (default): read cache, on miss read DB and set with TTL.
- **Write-through invalidation**: after a write, delete or update the affected keys/tags in the same code path.
- **Tag-based invalidation**: tag entries by entity (`project:123`, `org:9`) so one write clears all related views.
- **Stale-while-revalidate**: serve stale, refresh in the background for read-heavy data.

## Keys and TTLs
- Namespaced, versioned keys: `v1:org:9:project:123:summary`. Bump the version to invalidate everything after a schema change.
- Always set a TTL. Add jitter (plus or minus 10%) so keys do not expire together.
- Include the tenant in every key to prevent cross-tenant leaks.

## Protect the database
- **Stampede protection**: single-flight lock (`SET key NX PX`) so only one request rebuilds a hot key; others wait or get stale data.
- **Negative caching** for "not found" lookups (short TTL) to stop repeated misses.
- Cache size limits and eviction policy (`allkeys-lru`) on Redis; monitor hit rate, memory and evictions.

## Rules
- Measure first: cache only what is slow or hot (from traces/slow query log).
- Every cache has an owner, a TTL and an invalidation path written next to it.
- The app must still work (slower) if the cache is down: catch cache errors and fall back to the DB.
