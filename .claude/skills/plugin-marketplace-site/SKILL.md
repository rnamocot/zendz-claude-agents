---
name: plugin-marketplace-site
description: Building a WordPress plugin marketplace website (free + Pro plugins) on WordPress with a block theme and Freemius checkout. Use when designing or building the plugin shop site, plugin product pages, Free vs Pro comparison, pricing and bundles, docs, changelog, live demos with WordPress Playground, customer account and support pages.
---

# Plugin Marketplace Site (WordPress + Freemius)

All house rules apply (`design-system`, `responsive-layout`, `motion-animations`, `marketing-homepage`, `seo-optimization`). This skill adds what a plugin business site needs.

## Platform
- WordPress with a **custom block theme** (`theme.json` tokens = two-tone palette, Inter or chosen font, fluid type scale). Patterns for hero, plugin cards, comparison table, pricing, FAQ, CTA band. No page builders.
- Plugins on the site itself: your own WebTarsier plugins (dogfooding), Freemius Checkout + Freemius Customer Portal, a docs solution (custom post type `docs` with taxonomy, or a docs plugin), SEO plugin, caching (your own if available), security (your own), SMTP, privacy-friendly analytics.
- Hosting with full-page cache + CDN; staging site for changes.

## Information architecture
```
/                       Home (marketing-homepage blueprint)
/plugins/               Catalog: filter by category (Forms, Security, Performance, WooCommerce, Payments, Leads, Calculators, APIs, AI/MCP)
/plugins/<slug>/        Product page (template below)
/pricing/               All plans + bundle
/bundle/                All Plugins pass
/docs/ and /docs/<plugin>/<article>/
/changelog/<plugin>/
/blog/                  SEO content (content-seo)
/support/  /contact/  /about/
/account/               Freemius Customer Portal (licenses, downloads, invoices, sites)
/legal: /privacy/ /terms/ /refund-policy/ /licensing/
```

## Plugin product page template
1. Hero: plugin name as h1 (one heading, no eyebrow), outcome-focused line, **Download Free** (links to WordPress.org) + **Get Pro** buttons, rating and active installs (pulled from the WordPress.org API and cached daily), real admin screenshot or short loop video.
2. **Try it live**: "Open live demo" button launching WordPress Playground with a blueprint that installs and configures the plugin (`https://playground.wordpress.net/?blueprint-url=...`). No sandbox servers to maintain.
3. Features grid (bento) with real UI shots.
4. **Free vs Pro comparison table**: check icons in accent color, Pro column highlighted with a ribbon label, sticky header, collapses to stacked cards on mobile.
5. Use cases / integrations (branded icons: Contact Form 7, WooCommerce, HubSpot, Mailchimp, Stripe, PayMongo...).
6. Testimonials and WordPress.org reviews (real only).
7. Pricing for this plugin (Single, 5 sites, Unlimited) + "or get every plugin in the Bundle".
8. FAQ (`FAQPage` schema), changelog excerpt, requirements (WP, PHP, WooCommerce versions), docs links.
9. Final CTA band.

## Pricing and checkout
- Freemius Checkout overlay/embedded (JS SDK) on Buy buttons, with plan, licenses and billing cycle pre-selected per button. Show local currency where supported, taxes handled by Freemius.
- Annual/lifetime toggle, show savings, refund guarantee near buttons, secure checkout note, accepted payment icons (branded).
- Bundle shown on every plugin pricing block as the upgrade anchor.
- Track `checkout_opened`, `purchase` (Freemius webhooks to analytics server side), `free_download_click` (`analytics-tracking`).

## Structured data and SEO
- `SoftwareApplication` per plugin: `applicationCategory: "BusinessApplication"` (or `DeveloperApplication`), `operatingSystem: "WordPress"`, `offers` (free 0 and Pro prices), `aggregateRating` only from real WordPress.org ratings.
- Target keywords: "<feature> plugin for WordPress", "contact form 7 <feature>", "woocommerce <gateway> payment gateway", "best <category> plugin", "<competitor> alternative".
- Comparison pages (`webtarsier-x-vs-competitor`) and integration pages.
- WordPress.org readme is a second ranking page: keep it aligned with the product page.

## Docs
Getting started, settings reference, hooks/filters reference for developers, troubleshooting, FAQ. Search, breadcrumbs, "Was this helpful?", last updated date, `HowTo`/`TechArticle` where appropriate.

## Trust and support
Support form (rate limited, honeypot), response time promise, public roadmap, changelog with dates, status of compatibility ("Tested with WordPress 6.9, WooCommerce 10.x"), refund policy, company info, GPL licensing page explaining what customers get (updates and support).

## Email (email-marketing)
Free users who opt in via Freemius: onboarding tips, Pro feature highlights, launch announcements. Customers: welcome with license, renewal reminders (30/7/1 days), win-back on expiry.
