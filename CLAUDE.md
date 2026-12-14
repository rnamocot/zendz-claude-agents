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

Quick rules (details in skills):
- Branded icons for brands, one UI icon set, no emoji icons.
- Just a heading, no eyebrow or sub-heading stacked above it.
- Product-appropriate fonts (default Inter), small professional sizes.
- No green labels with blinking dots. Small labels are ribbons, not pills.
- No em dashes anywhere in content.
- Responsive on desktop, ultrawide, tall screens, tablet, mobile. Mobile nav is app style with a bottom tab bar.
- SEO optimized and technical SEO audited before release.
- Rate limit most requests, sized to the real need, with bounded memory.
- Always animate (with reduced-motion support). No AI-slop layouts.
- Footer always, with the year generated dynamically.
- Fast loading (Lighthouse mobile 90+). `cursor: pointer` on everything clickable.
- Marketing-ready homepage. Two-tone colors; dark theme with neon accent by default.
- Before saying done: run `node .claude/skills/design-qa/scripts/site-lint.mjs <src>` and fix errors.
