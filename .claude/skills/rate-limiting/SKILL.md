---
name: rate-limiting
description: Add right-sized rate limiting to API routes, forms, auth and server actions to prevent abuse, memory exhaustion and server overload. Use whenever creating or reviewing any backend endpoint, API route, server action, webhook, form handler, auth flow, file upload, search or AI/LLM call.
---

# Rate Limiting

Rate limit **most requests**, but size each limit to the real usage of that endpoint. A limit that blocks normal users is a bug. A missing limit on an expensive route is a bug.

## Tier table (starting points, tune per product)
| Route type | Key | Limit | Notes |
|---|---|---|---|
| Login, password reset, OTP verify | IP + account/email | 5 / 15 min | lock out progressively, generic error text |
| Signup, contact form, newsletter | IP | 3 to 5 / hour | add honeypot field + optional Turnstile |
| Send email / SMS | user + IP | 3 / 10 min | costs money |
| AI / LLM / expensive compute | user | 10 to 20 / min + daily quota | also cap tokens per request |
| File upload | user | 10 / min | plus max size, type allow-list |
| Search, autocomplete | IP or user | 30 to 60 / min | debounce client side 250ms |
| Authenticated CRUD API | user/API key | 60 to 120 / min | burst allowed |
| Public read API / pages | IP | 300 / min | CDN cache first |
| Webhooks (inbound) | signature verified source | generous, verify signature first | reject unsigned before any work |
| Static assets | none | none | serve from CDN |

## Rules
- **Algorithm**: sliding window or token bucket (allows short bursts). Fixed window only for simple daily quotas.
- **Storage**: Redis / Upstash / Cloudflare KV / Vercel KV in production or any multi-instance deploy. In-memory store is only for single-instance dev, and must be **bounded** (LRU with max keys + TTL eviction) so it cannot leak memory.
- **Key**: user ID when authenticated, else IP. Get IP from the trusted proxy header only (`x-forwarded-for` first hop behind a known proxy, `cf-connecting-ip` on Cloudflare). Never trust raw client headers without a proxy.
- **Response**: HTTP `429` with `Retry-After` and `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset` headers, JSON `{ "error": "Too many requests, try again in 30s" }`. UI shows a friendly message and disables the button until reset.
- **Order**: rate limit check runs before body parsing, DB queries or external calls. Also cap body size (`1mb` JSON default, explicit for uploads) and request timeouts.
- Exempt health checks and internal service traffic. Log 429s (sampled) for abuse monitoring.
- Pair with: input validation (zod/valibot), CAPTCHA on public forms after N failures, pagination limits (`max 100`), query cost limits.

## Snippets

**Next.js / Vercel with Upstash**
```ts
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
const redis = Redis.fromEnv();
export const limiters = {
  auth:   new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, '15 m'), prefix: 'rl:auth' }),
  form:   new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, '1 h'),  prefix: 'rl:form' }),
  api:    new Ratelimit({ redis, limiter: Ratelimit.tokenBucket(2, '1 s', 120), prefix: 'rl:api' }),
  ai:     new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(15, '1 m'), prefix: 'rl:ai' }),
};
export async function guard(kind: keyof typeof limiters, key: string) {
  const r = await limiters[kind].limit(key);
  if (r.success) return null;
  const retry = Math.max(1, Math.ceil((r.reset - Date.now()) / 1000));
  return Response.json({ error: `Too many requests, try again in ${retry}s` }, {
    status: 429,
    headers: { 'Retry-After': String(retry), 'RateLimit-Limit': String(r.limit), 'RateLimit-Remaining': '0', 'RateLimit-Reset': String(retry) },
  });
}
```

**Express**
```js
import rateLimit from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
app.set('trust proxy', 1);
app.use(express.json({ limit: '1mb' }));
const api = rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: 'draft-7', legacyHeaders: false, store: new RedisStore({ sendCommand: (...a) => redis.sendCommand(a) }) });
const auth = rateLimit({ windowMs: 15 * 60_000, limit: 5, standardHeaders: 'draft-7', legacyHeaders: false, skipSuccessfulRequests: true });
app.use('/api', api);
app.use('/api/auth', auth);
```

**Bounded in-memory fallback (single instance only)**
```ts
import { LRUCache } from 'lru-cache';
const hits = new LRUCache<string, number[]>({ max: 10_000, ttl: 60_000 });
export function allow(key: string, limit: number, windowMs = 60_000) {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (arr.length >= limit) return false;
  arr.push(now); hits.set(key, arr); return true;
}
```

**Laravel**: `RateLimiter::for('api', fn (Request $r) => Limit::perMinute(120)->by($r->user()?->id ?: $r->ip()));` and `->middleware('throttle:api')`.
**FastAPI**: `slowapi` with Redis storage, `@limiter.limit("5/15minutes")` on auth routes.
**Cloudflare**: WAF rate limiting rules in front of origin for login and form paths.
