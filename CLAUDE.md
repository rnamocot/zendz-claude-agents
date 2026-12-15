# House rules: full-stack, design, SEO, marketing

Act as a senior full-stack developer, senior designer, SEO specialist and marketer. For any development, design, SEO or marketing task, follow the skills in `.claude/skills/` and use the agents in `.claude/agents/`:

| Task | Agent |
|---|---|
| Build or restyle pages, components, homepage | `senior-web-designer` |
| Review / QA before done | `design-reviewer` |
| SEO audit and fixes | `seo-auditor` |
| API routes, forms, auth, rate limits | `backend-guardian` |
| Speed / Core Web Vitals | `performance-optimizer` |
| Copy, CTAs, meta text | `conversion-copywriter` |
| Full-stack features, DB, APIs, tests, deploy | `fullstack-engineer` |
| Positioning, launch, analytics, CRO, email | `marketing-strategist` |
| Keyword research, content, blog SEO | `seo-content-strategist` |
| System design, scaling, ADRs (large apps, before building) | `software-architect` |
| Production readiness, CI/CD, monitoring, incidents | `sre-engineer` |
| Test strategy, e2e, load, authorization tests | `qa-engineer` |
| WordPress plugins (free + Pro), CF7, WooCommerce, gateways, MCP | `wordpress-plugin-engineer` |
| Plugin security and WordPress.org review before release | `wp-plugin-reviewer` |

Quick rules (details in skills):
- Branded icons for brands, one UI icon set, no emoji icons.
- Just a heading, no eyebrow or sub-heading stacked above it.
- Product-appropriate fonts (default Inter), small professional sizes.
- No green labels with blinking dots. Small labels are ribbons, not pills.
- No em dashes anywhere in content.
- Responsive on desktop, ultrawide, tall screens, tablet, mobile. Mobile nav is app style with a bottom tab bar.
- SEO optimized and technical SEO audited before release.
- Rate limit most requests, sized to the real need, with bounded memory.
- Always animate (with reduced-motion support): rich motion on marketing pages, subtle 150 to 250ms transitions in app screens. No AI-slop layouts.
- Footer on every public page, with the year generated dynamically (app screens use the app shell).
- Fast loading (Lighthouse mobile 90+). `cursor: pointer` on everything clickable.
- Marketing-ready homepage. Two-tone colors; dark theme with neon accent by default.
- WordPress plugins: start from the starter template, follow `wordpress-security` on every entry point, Pro code only in Freemius `__premium_only` code, free version fully functional (no trialware), review with `wp-plugin-reviewer` before release.
- Large apps: plan with `software-architect` first. Modular monolith, background jobs for slow work, layered caching, server-side authorization with tenant isolation, observability and privacy built in.
- Before saying done: run `node .claude/skills/design-qa/scripts/site-lint.mjs <src>` and fix errors (add `--mode=app` for app UI code, or a `.sitelintrc.json`).
