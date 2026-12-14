---
name: web-security
description: Baseline web security for sites and APIs. Use whenever building backend routes, forms, auth, file uploads, environment config, or before deploying. Covers security headers, CSP, input validation, auth/session hardening, secrets, CORS and dependency hygiene. Pairs with rate-limiting.
---

# Web Security Baseline

- **Headers** on every response:
  `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`,
  `Content-Security-Policy` (start strict, nonce-based scripts, `frame-ancestors 'none'`),
  `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
  `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Cross-Origin-Opener-Policy: same-origin`.
- **Input**: validate every input server side with a schema (zod, valibot, pydantic, Laravel validation). Allow-lists over block-lists. Limit string lengths and array sizes.
- **Output**: escape by default (framework templating); never `dangerouslySetInnerHTML`/`v-html` with user data without DOMPurify.
- **Database**: parameterized queries or ORM only. Least-privilege DB user.
- **Auth**: use a proven library (Auth.js, Lucia patterns, Clerk, Supabase, Laravel Sanctum/Fortify). Passwords with argon2id/bcrypt. Sessions in `HttpOnly; Secure; SameSite=Lax` cookies. CSRF protection for cookie auth. Rotate session on login. Generic error messages ("Invalid email or password").
- **Rate limits** on all auth and write routes (see `rate-limiting`).
- **Uploads**: size limit, MIME + magic byte check, random filenames, store outside web root or in object storage, never execute.
- **CORS**: explicit origin allow-list, no `*` with credentials.
- **Secrets**: only in env vars / secret manager, never committed, never `NEXT_PUBLIC_`/`VITE_` prefixed unless meant to be public. `.env*` in `.gitignore`.
- **Errors**: no stack traces to clients in production. Log server side with request IDs.
- **Dependencies**: `npm audit` / `pnpm audit`, Dependabot or Renovate, lockfile committed.
- **Bots/spam**: honeypot fields, Cloudflare Turnstile on public forms.
