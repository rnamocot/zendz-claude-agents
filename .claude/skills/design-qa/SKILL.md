---
name: design-qa
description: Pre-ship quality gate that checks a site against all house rules (no em dashes, footer year, cursor pointer, alt text, meta tags, ribbon labels, no pill badges, no blinking status dots, heading stacks, responsive, SEO, rate limits, animations). Use before saying any website task is done, before a release, or when asked to review, QA or check a site.
---

# Design QA Gate

Run this before declaring any web task finished.

## 1. Automated lint
```bash
node .claude/skills/design-qa/scripts/site-lint.mjs <project-src-dir>
```
(When installed globally use `~/.claude/skills/design-qa/scripts/site-lint.mjs`.)
It flags: em dashes, hardcoded footer years, missing `cursor: pointer` base rule, `<img>` without alt/width/height, missing viewport/description/canonical/lang, `outline: none` with no `:focus-visible` anywhere, pill badges, pulse/blink status dots (skeleton loaders are allowed), `100vh` without a dvh fallback, eyebrow-above-heading stacks. Fix every error; justify or fix warnings.

**Modes**
- `--mode=site` (default): marketing/public sites. All checks, including meta description, canonical, footer and animations.
- `--mode=app`: app UI codebases. Skips page-level SEO, footer and animation checks that do not apply to dashboards.

**Config** (large projects): copy `sitelintrc.example.json` (next to this file) to `.sitelintrc.json` in the project root.
```json
{ "mode": "app", "ignore": ["src/legacy/**", "**/*.stories.tsx"], "rules": { "use-dvh": "off", "img-dimensions": "error" } }
```
Ignore patterns are relative to the config file's folder. Rule levels: `off`, `info`, `warn`, `error`. In a monorepo, run once per app (`apps/web` in site mode, `apps/dashboard` in app mode), each with its own config.

## 2. Manual checklist
**Design**
- [ ] Two-tone palette, single accent; dark theme with neon accent unless brand says otherwise.
- [ ] Fonts fit the product, max 2 families, professional small sizes.
- [ ] No sub-heading/eyebrow stacked on headings.
- [ ] Small labels are ribbons (square, notched), no pill chips.
- [ ] No green blinking/pulsing status labels.
- [ ] Branded icons for brands (simple-icons), one UI icon set, no emoji icons.
- [ ] Layout passes the anti AI-slop list in `design-system` section 8.
- [ ] Hero has grid lines or animated background, real visual, clear CTA.
- [ ] Footer present, current year dynamic, sticks to bottom on short pages.

**Interaction and motion**
- [ ] Every clickable element has `cursor: pointer` and hover/active/focus states.
- [ ] Entrance, scroll reveal and hover animations present; reduced motion respected.

**Responsive**
- [ ] 320, 375, 768, 1024, 1440, 1920 widths and a tall 390x1000 viewport look intentional.
- [ ] Mobile nav is app style: compact top bar + bottom tab bar + bottom sheet.

**SEO, speed, security**
- [ ] `technical-seo-audit` run, no Critical/High open.
- [ ] Lighthouse mobile: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100.
- [ ] Rate limits on all write/auth/expensive routes, sized per `rate-limiting` tiers.
- [ ] Security headers set.

**Marketing**
- [ ] Homepage follows `marketing-homepage` blueprint, CTAs tracked, no invented proof.

## 3. Visual check (when a browser tool is available)
Screenshot the homepage at 375, 768 and 1440 widths and review like a senior designer: alignment, spacing rhythm, hierarchy, contrast, consistency. Fix before reporting done.

Report results as a short table: check, status, fix applied.
