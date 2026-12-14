---
name: technical-seo-audit
description: Run a full technical SEO audit of a site or codebase and produce a prioritized findings report with fixes. Use before any release, when asked to audit, check or verify SEO, or when a site must be "technical SEO audited". Covers crawlability, indexability, metadata, structured data, Core Web Vitals, mobile, security, internationalization and links.
---

# Technical SEO Audit

Produce a report with a score per area, then a prioritized list: **Critical** (blocks indexing/ranking), **High**, **Medium**, **Low**. Every finding has: page(s), evidence, why it matters, exact fix (file + code). Fix what you can, then re-check.

## How to audit
1. **Code pass**: grep the codebase for templates, layouts, metadata, robots, sitemap, redirects, headers config.
2. **Build/run pass**: build the site, serve it locally, fetch pages with `curl -sI` and `curl -s` to check status codes, headers and rendered HTML (view source, not DOM, to confirm SSR).
3. **Tool pass** (when available): Lighthouse CLI (`npx lighthouse URL --only-categories=seo,performance,accessibility,best-practices --output=json`), `npx unlighthouse` for whole-site, Rich Results Test, PageSpeed Insights, broken link check (`npx linkinator URL --recurse`).
4. Run `node .claude/skills/design-qa/scripts/site-lint.mjs <dir>` for rule violations.

## Checklist

### Crawlability
- [ ] `robots.txt` exists, returns 200, does not block CSS/JS/images or important paths, lists sitemap.
- [ ] `sitemap.xml` valid, only 200 + canonical + indexable URLs, referenced in robots.
- [ ] All internal links are real `<a href>` (not JS onclick), no orphan pages, click depth 3 or less.
- [ ] No broken internal/external links (4xx/5xx). No redirect chains or loops. 301 for permanent moves.
- [ ] Custom 404 returns real 404 status (no soft 404s).

### Indexability
- [ ] Self-referencing canonical on every indexable page; no conflicting canonical/noindex.
- [ ] Staging/preview domains noindexed (header `X-Robots-Tag: noindex`).
- [ ] Single host + protocol: http to https, www/apex consolidated, trailing slash consistent.
- [ ] Duplicate content from params handled (canonical or noindex).
- [ ] Content rendered in initial HTML (SSR/SSG), not only after JS.

### On-page
- [ ] Unique title (50 to 60 chars) and meta description (140 to 160) on every page.
- [ ] Exactly one h1; heading hierarchy has no skips.
- [ ] Images have alt, dimensions, modern formats.
- [ ] `lang` attribute, viewport meta, charset.
- [ ] Open Graph + Twitter tags with valid 1200x630 image.

### Structured data
- [ ] JSON-LD valid, matches visible content, correct types per page.
- [ ] No errors in Rich Results Test.

### Performance (Core Web Vitals, mobile)
- [ ] LCP < 2.5s, INP < 200ms, CLS < 0.1. Lighthouse performance 90+.
- [ ] TTFB < 800ms. Compression (br/gzip). HTTP/2 or 3. Cache headers on static assets (`immutable`).
- [ ] See `performance-speed` skill for fixes.

### Mobile
- [ ] Responsive at 320px with no horizontal scroll, tap targets 44px, font 16px on inputs (no iOS zoom).

### Security / trust
- [ ] HTTPS everywhere, HSTS, no mixed content.
- [ ] Security headers: CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `frame-ancestors`.

### International (if applicable)
- [ ] `hreflang` reciprocal, includes `x-default`, matches canonicals.

### Accessibility signals
- [ ] Lighthouse accessibility 95+; contrast, labels, landmarks.

## Report format
```
# Technical SEO Audit: <site> (<date>)
Overall: 82/100   Crawl 9/10 · Index 8/10 · On-page 7/10 · Schema 6/10 · CWV 8/10 · Mobile 9/10 · Security 9/10

## Critical
1. <title> | pages: /pricing | evidence: ... | fix: ...
## High
...
## Passed checks
...
```
Note: use the separator "·" or "|" in reports, never em dashes.
