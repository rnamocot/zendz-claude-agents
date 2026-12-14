---
name: email-marketing
description: Transactional and marketing email: welcome and onboarding sequences, newsletters, launch emails, templates and deliverability. Use when building email templates, writing email sequences, wiring signup or newsletter forms, or fixing emails landing in spam.
---

# Email Marketing

## Deliverability first
- SPF, DKIM, DMARC on the sending domain. Separate subdomains for transactional (`mail.`) and marketing (`news.`).
- Double opt-in for newsletters, one-click unsubscribe (`List-Unsubscribe` + `List-Unsubscribe-Post` headers), physical address in marketing footers.
- Rate limit signup endpoints and add a honeypot to stop list bombing.

## Templates
- React Email or MJML, 600px max width, single column, system or web-safe fallback fonts, dark mode tested, alt text on images, live text (not image-only), plain text version.
- Brand two-tone colors, one CTA button (bulletproof button markup), footer with current year generated at send time.

## Core sequences
1. **Welcome** (immediately): thank, what to expect, one first action.
2. **Onboarding** (days 1, 3, 5, 7): one feature or outcome per email, tied to activation steps; stop when user activates.
3. **Trial ending** (3 days and 1 day before).
4. **Win-back** (inactive 30 days).
5. **Newsletter**: consistent schedule, one main story, 2 to 3 links, one CTA.

## Writing
Subject 30 to 50 chars, specific, no spammy caps or symbols; preview text set deliberately. Short paragraphs, one idea per email, follows `copywriting-style` (no em dashes).

## Measure
Open rate (directional only), click rate, conversion per email, unsubscribe and spam complaint rate (keep under 0.1%).
