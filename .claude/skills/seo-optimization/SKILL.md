---
name: seo-optimization
description: On-page and technical SEO standards to apply while building any public website or page. Use whenever creating pages, routes, layouts, blog posts, product pages or metadata; covers titles, meta, headings, canonical, Open Graph, structured data (JSON-LD), sitemap, robots, internal linking, images and URLs.
---

# SEO Optimization (build-time standard)

Every public page ships SEO-ready. Apply all of this while building, then run the `technical-seo-audit` skill before release.

## Per page
- `<html lang="en">` (correct locale), `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`.
- **Title**: unique, 50 to 60 chars, primary keyword first, `Primary Keyword | Brand`.
- **Meta description**: unique, 140 to 160 chars, includes keyword + benefit + action.
- **Canonical**: absolute URL `<link rel="canonical" href="https://example.com/page">`. Self-referencing on every indexable page.
- **One h1** matching search intent, logical h2/h3 outline containing related terms.
- **Open Graph + Twitter**: `og:title`, `og:description`, `og:image` (1200x630, <300KB), `og:url`, `og:type`, `og:site_name`, `twitter:card=summary_large_image`.
- **Favicons**: `favicon.ico`, `icon.svg`, `apple-touch-icon.png` (180), `site.webmanifest`, `theme-color`.
- **Structured data (JSON-LD)**: `Organization` + `WebSite` (with `SearchAction` if search exists) on home; `BreadcrumbList` on inner pages; `Product`/`SoftwareApplication`/`Offer` on pricing/product; `Article`/`BlogPosting` on posts; `FAQPage` only when visible FAQ exists; `LocalBusiness` if physical. Validate with Rich Results Test.
- **Images**: descriptive `alt`, descriptive filenames (`team-dashboard-analytics.webp`), `width`/`height`, AVIF/WebP, lazy below the fold.
- **Links**: descriptive anchor text (never "click here"), internal links to related pages, `rel="noopener"` on `target="_blank"`, `rel="nofollow sponsored"` on paid links.
- **URLs**: lowercase, hyphenated, short, no IDs or query strings for content, trailing slash policy consistent.
- **Content**: answer the intent in the first 100 words, use semantic HTML (`header nav main article section aside footer`), keep text crawlable (not in images or canvas).

## Site wide
- `robots.txt` with `Sitemap: https://example.com/sitemap.xml`; block admin, cart, search results, staging.
- `sitemap.xml` auto-generated, only canonical 200 pages, `lastmod` accurate. Split above 50k URLs.
- HTTPS only, one host (www or apex) with 301 redirects, no redirect chains.
- Custom 404 page that returns HTTP 404 and links home + popular pages. 410 for intentionally removed content.
- `hreflang` for multi-language sites (with `x-default`).
- Pagination: self-canonical per page, crawlable `<a href>` links.
- Noindex: staging, thank-you pages, internal search, filtered duplicates.
- Rendering: SSR or SSG for marketing and content pages. Do not rely on client-only rendering for indexable content.
- Breadcrumb navigation on pages deeper than one level.

## Framework snippets
**Next.js App Router**
```ts
export const metadata: Metadata = {
  metadataBase: new URL('https://example.com'),
  title: { default: 'Brand | Primary keyword', template: '%s | Brand' },
  description: '...',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Brand', images: ['/og.png'] },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};
// app/sitemap.ts and app/robots.ts for generated files
```
**JSON-LD**
```html
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Organization","name":"Brand","url":"https://example.com","logo":"https://example.com/logo.png","sameAs":["https://x.com/brand","https://github.com/brand"]}
</script>
```
