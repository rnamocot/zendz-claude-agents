---
name: analytics-tracking
description: Marketing analytics and conversion tracking. Use when adding analytics, tracking events, conversion goals, UTM campaigns, ad pixels, cookie consent, dashboards of marketing KPIs, or when asked how a site or campaign is performing.
---

# Analytics and Tracking

## Tool choice
- Default: privacy-friendly, cookieless (Plausible, Umami, Fathom, Vercel Analytics). No cookie banner needed for these in most cases.
- GA4 + Google Tag Manager when ads, remarketing or the client requires it, with Consent Mode v2 and a consent banner (EU/UK).
- Product analytics for apps: PostHog (events, funnels, session replay, feature flags).
- Load all tags deferred / after interaction to protect performance.

## Event plan (write it before coding)
| Event | Trigger | Properties |
|---|---|---|
| `cta_click` | any CTA | `location` (hero, pricing, footer), `label` |
| `signup_started` | signup form opened | `plan`, `source` |
| `signup_completed` | account created (server side) | `plan`, `method` |
| `lead_submitted` | contact / demo form success | `form` |
| `checkout_started` / `purchase` | Stripe events (server side) | `plan`, `value`, `currency` |
| `newsletter_subscribed` | confirm success | `location` |
- Snake_case names, verb past tense, consistent properties. Fire money and signup events **server side** so ad blockers do not hide them.
- Use `data-track="hero_cta"` attributes + one delegated click listener instead of scattered code.

## UTM convention
`utm_source` (google, newsletter, x), `utm_medium` (cpc, email, social, referral), `utm_campaign` (kebab-case-campaign-name), optional `utm_content`. Persist first-touch UTMs on signup records.

## Ads pixels
Meta, Google Ads, LinkedIn, X: only with consent; prefer server-side conversion APIs. Never send personal data unhashed.

## KPIs to report
Visitors, signup conversion rate (by source), lead to customer rate, CAC by channel, activation rate, MRR/revenue, top landing pages by conversions, Core Web Vitals. Weekly snapshot with change vs previous period. Never fabricate numbers; mark missing data.
