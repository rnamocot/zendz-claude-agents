---
name: performance-speed
description: Site speed and Core Web Vitals rules for fast loading. Use whenever building or reviewing pages, choosing libraries, adding images, fonts, scripts, animations or third-party embeds, and before release. Targets LCP under 2.5s, INP under 200ms, CLS under 0.1 and Lighthouse 90+ on mobile.
---

# Performance and Site Speed

Budget per marketing page (mobile, compressed): **JS < 150KB**, **CSS < 50KB**, **fonts < 100KB**, **hero image < 150KB**, total transfer < 1MB, requests < 50.

## Images
- AVIF/WebP via `<picture>` or framework image component (`next/image`, `astro:assets`, `@nuxt/image`).
- Always `width` + `height` (or `aspect-ratio`) to prevent CLS.
- LCP image: `fetchpriority="high"`, no lazy loading, preload if CSS background. Everything else `loading="lazy" decoding="async"`.
- Responsive `srcset` + `sizes`. SVG for logos/icons (optimized with SVGO).

## Fonts
- Self-host WOFF2, variable font, Latin subset. `font-display: swap`. Preload only the main weight. Size-adjusted fallback (`next/font` does this) to stop layout shift.

## JavaScript
- Ship less: server components / static HTML by default, islands for interactivity.
- Code split per route, dynamic import heavy widgets (charts, maps, editors, 3D, animation libs) on interaction or visibility.
- Defer third-party scripts (analytics `defer`/`afterInteractive`, chat widgets on idle or click). Use Partytown for heavy tags.
- Avoid moment, lodash full, jQuery. Tree-shake icon sets (import single icons).
- Break long tasks (>50ms) to keep INP low; debounce input handlers.

## CSS
- Critical CSS inlined (framework default), rest loaded async. Purge unused (Tailwind does this).
- `content-visibility: auto` on long below-the-fold sections.

## Network and server
- CDN for static assets with `Cache-Control: public, max-age=31536000, immutable` on hashed files.
- HTML: `s-maxage` + `stale-while-revalidate` or SSG/ISR.
- Brotli compression, HTTP/2+, `preconnect` to required origins only (max 2 to 3).
- Database: indexes on filtered columns, pagination, no N+1, cache hot queries.

## Animations
- GPU-safe properties only; pause canvas/WebGL loops off-screen; `requestAnimationFrame`, not `setInterval`.

## Verify
```bash
npx lighthouse http://localhost:3000 --form-factor=mobile --only-categories=performance --view
npx @next/bundle-analyzer   # or vite-bundle-visualizer, source-map-explorer
```
Report LCP element, CLS sources and largest bundles; fix until mobile score is 90+.
