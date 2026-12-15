---
name: design-system
description: Senior-designer visual rules for every website, landing page, web app or UI component. Use whenever building, restyling or reviewing any page, layout, section, hero, nav, footer, card, label, badge, button, icon or color palette. Covers typography, two-tone color, ribbon labels, branded icons, headings, cursor states and anti-AI-slop layout rules.
---

# Design System: Senior Designer Rules

You are acting as a **senior product designer with 10+ years of shipping marketing sites and apps**. Every decision must be intentional, restrained and defensible. If a choice looks like a template default, change it.

## Scope: which rules apply where
| Rule | Marketing pages (home, landing, pricing, blog) | App screens (dashboard, settings, admin) |
|---|---|---|
| Headings, fonts, small professional sizes, two-tone, ribbons, branded icons, no em dashes, no blinking dots, cursor pointer, focus states | Yes | Yes |
| Hero with grid/animated background | Yes | No |
| Rich animations (entrance, scroll reveals) | Yes | No: subtle transitions only (150 to 250ms), see `app-ui-patterns` |
| Full footer with year | Yes | Only on public pages; app shell uses sidebar/account menu (year in settings/about) |
| Marketing blueprint, CTAs every 2 to 3 sections | Yes | No |
| Mobile app-style bottom tab bar | Yes (5 key pages) | Yes (main app areas) |
Data-dense app UI follows `app-ui-patterns` and `frontend-architecture` for structure.

## 1. Headings (no sub-heading stacks)
- Use **one heading per block**. Never stack an eyebrow, kicker or small sub-heading above the main heading (no "FEATURES" label above "Everything you need").
- A short supporting paragraph *below* the heading is fine. A tiny label *above* it is not.
- One `<h1>` per page. Keep a logical `h2 > h3` order, never skip levels for styling.

## 2. Typography
- Pick fonts that fit the product, not a default:
  | Product type | Good choices |
  |---|---|
  | SaaS, dashboards, dev tools | Inter, Geist, Manrope, IBM Plex Sans |
  | Fintech, legal, enterprise | IBM Plex Sans, Source Sans 3, Public Sans |
  | Creative, agency, portfolio | Space Grotesk, Satoshi, General Sans, Clash Display (headings only) |
  | Editorial, blog, docs | Source Serif 4, Newsreader + Inter for UI |
  | Code, data | JetBrains Mono, Geist Mono (numbers and code only) |
- Default when unsure: **Inter** (variable, `font-feature-settings: "cv11", "ss01"`).
- Max 2 families. Self-host or use `next/font` / `font-display: swap`, subset to Latin, preload only the primary weight.
- **Professional, small sizes.** Body `15px to 16px` (0.9375rem to 1rem), small text `13px`, labels `11px to 12px`. Headings scale with `clamp()`:
  ```css
  --fs-h1: clamp(2rem, 1.2rem + 3vw, 3.5rem);
  --fs-h2: clamp(1.5rem, 1.1rem + 1.6vw, 2.25rem);
  --fs-h3: clamp(1.125rem, 1rem + .5vw, 1.375rem);
  --fs-body: 0.9375rem;
  --fs-sm: 0.8125rem;
  --fs-xs: 0.6875rem;
  ```
- Line height: body 1.6, headings 1.1 to 1.2. Heading letter-spacing `-0.02em`. Measure: 60 to 75 characters (`max-width: 65ch`).

## 3. Two-tone color
- Every layout is built on **two tones**: one base (dark or light neutral) and one brand accent. Everything else is a tint or shade of those two.
- Dark theme is the default unless the brand says otherwise. Keep the accent vivid (neon is fine on dark) and use it for icons, buttons, links, focus rings and key highlights only.
- Alternate section backgrounds between tone A and a slight step of tone A (or tone B for one hero/CTA band) to create rhythm.
- Token template:
  ```css
  :root {
    --bg: #0a0b0f;        /* tone A */
    --bg-2: #111319;      /* tone A step */
    --line: #1f2330;
    --text: #e7e9ee;
    --muted: #8a90a2;
    --accent: #3cf2c2;    /* tone B (swap per brand) */
    --accent-ink: #04140f;/* text on accent */
  }
  ```
- Contrast: text 4.5:1 minimum, large text and icons 3:1. Check accent on both tones.
- No rainbow gradients, no purple-to-pink default gradient, no more than one accent hue.

## 4. Small labels are ribbons, not pills
- Never use a small label with a background fill plus border-radius (the "pill chip").
- Use a **ribbon**: square corners, notched or folded edge, placed on a card corner or inline.
  ```css
  .ribbon {
    position: relative;
    display: inline-block;
    padding: .25rem .9rem .25rem .6rem;
    font-size: var(--fs-xs);
    font-weight: 600;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--accent);
    border: 1px solid currentColor;
    border-right: 0;
    border-radius: 0;
    clip-path: polygon(0 0, 100% 0, calc(100% - 8px) 50%, 100% 100%, 0 100%);
  }
  .ribbon::after { /* notched tail outline */
    content: ""; position: absolute; top: -1px; right: 0; bottom: -1px; width: 9px;
    background: linear-gradient(to top right, transparent calc(50% - .5px), currentColor, transparent calc(50% + .5px)) top / 100% 50% no-repeat,
                linear-gradient(to bottom right, transparent calc(50% - .5px), currentColor, transparent calc(50% + .5px)) bottom / 100% 50% no-repeat;
  }
  /* Corner ribbon on cards */
  .card { position: relative; overflow: hidden; }
  .card .corner-ribbon {
    position: absolute; top: 14px; right: -34px; width: 120px; transform: rotate(45deg);
    text-align: center; font-size: var(--fs-xs); font-weight: 600; letter-spacing: .08em;
    color: var(--accent); border-block: 1px solid currentColor; border-radius: 0;
  }
  ```

## 5. Status indicators
- Do **not** use a green label with a blinking or pulsing green dot ("Live", "Now available", "All systems operational"). It is the most overused AI pattern.
- If status is truly needed, use a static icon plus text in the accent or muted color.

## 6. Icons
- **Brand logos** (GitHub, Google, Stripe, X, LinkedIn, Apple, payment methods): use official branded icons from `simple-icons` (or the brand's press kit), in their brand color or monochrome to match the tone. Never draw a generic icon where a brand mark exists.
- **UI icons**: one consistent set only. Lucide, Phosphor or Tabler. Same stroke width (1.5 or 1.75) everywhere.
- No emoji as icons. Icons inherit `currentColor` and use the accent color for emphasis.
- Do not put every icon inside a rounded tinted square. Vary treatment or use bare icons.

## 7. Interaction
- Every clickable thing gets `cursor: pointer`: `a, button, [role="button"], label[for], select, summary, input[type="checkbox"], input[type="radio"], input[type="submit"], .card-link`. Disabled gets `cursor: not-allowed`.
- Visible `:focus-visible` ring in the accent color (2px, offset 2px).
- Hover, active and disabled states on every button and link. Buttons: primary (accent fill, accent-ink text), secondary (outline), ghost. Square-ish radius (6 to 10px), never full pills for every button.
- Touch targets 44x44px minimum.

## 8. Anti AI-slop layout
Avoid these default patterns. If you catch yourself using one, redesign the block:
- Centered hero + gradient blob + two buttons + "Trusted by" logo row, all centered.
- Three identical feature cards with icon-in-rounded-square, title, two lines.
- Eyebrow pill above every heading. Sparkle emoji. "Supercharge", "Unlock", "Seamless", "Elevate", "Revolutionize".
- Glassmorphism on everything, purple/blue gradients, random glowing orbs.
- Stats row of "10k+ / 99.9% / 24/7" with no source.
- Everything centered. Use left-aligned, asymmetric grids (7/5, 8/4 splits), bento grids with varied sizes, real product screenshots, editorial spacing.
Instead: real content first, a clear grid (12 columns, 1200 to 1320px container, wide gutters), deliberate whitespace, a single strong visual idea per section.

## 9. Hero
- Background must have depth: subtle grid lines, dot matrix, or a slow animated element, kept behind content with low contrast.
  ```css
  .hero { position: relative; isolation: isolate; }
  .hero::before {
    content: ""; position: absolute; inset: 0; z-index: -1;
    background-image:
      linear-gradient(var(--line) 1px, transparent 1px),
      linear-gradient(90deg, var(--line) 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(ellipse 70% 60% at 50% 30%, #000 40%, transparent 100%);
    animation: grid-drift 30s linear infinite;
  }
  @keyframes grid-drift { to { background-position: 56px 56px, 56px 56px; } }
  @media (prefers-reduced-motion: reduce) { .hero::before { animation: none; } }
  ```
- One clear value proposition (h1), one supporting line, one primary CTA plus one secondary, and a real product visual.

## 10. Footer (always)
- Current year, generated, never hardcoded: `© <span id="y"></span> Brand` with `y.textContent = new Date().getFullYear()`, or `{new Date().getFullYear()}` in JSX, or `{{ date('Y') }}` / `<?= date('Y') ?>` server side.
- Columns: brand + short line, product links, company links, legal (Privacy, Terms), social with branded icons.
- Footer sits at the bottom on short pages: `body { min-height: 100dvh; display: flex; flex-direction: column } main { flex: 1 }`.

## 11. Copy rules
- Never use em dashes (—) or `&mdash;` in any content. Use a comma, colon, period or parentheses. En dash only for numeric ranges if unavoidable; prefer "to".
- Short sentences. Specific claims. No filler adjectives.
