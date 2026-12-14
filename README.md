# zendz-claude-agents

A [Claude Code](https://claude.com/claude-code) kit that gives you a senior team in one install: a **full-stack developer**, a **designer**, an **SEO specialist** and a **marketer**.

9 agents and 24 skills that build, review, rank and grow websites and web apps to the same standard every time: two-tone, animated, responsive on every device, SEO audited, fast, secure, rate limited and marketing ready.

---

## The team

### Full-stack developer
| Type | Name | What it does |
|---|---|---|
| Agent | `fullstack-engineer` | Builds features end to end: database, API, UI, tests, deploy |
| Agent | `backend-guardian` | Rate limits, validation, security headers, memory safety on every endpoint |
| Agent | `performance-optimizer` | Measures and fixes Core Web Vitals and load speed |
| Skill | `fullstack-architecture` | Stack choice, project structure, TypeScript strictness, env, logging, conventions |
| Skill | `api-design` | REST conventions, status codes, one error format, pagination, idempotency, webhooks |
| Skill | `database-design` | Schema rules, indexes, N+1, migrations, backups |
| Skill | `testing-quality` | Unit, integration and Playwright e2e tests, CI quality gate |
| Skill | `devops-deployment` | Environments, GitHub Actions, domains, Docker, monitoring, launch checklist |
| Skill | `rate-limiting` | Limits per route type, Redis or bounded LRU stores, 429 handling |
| Skill | `web-security` | Headers, CSP, auth, sessions, uploads, secrets, CORS |
| Skill | `performance-speed` | Page weight budgets, images, fonts, JS splitting, caching |

### Designer
| Type | Name | What it does |
|---|---|---|
| Agent | `senior-web-designer` | Designs and builds sites, homepages and components |
| Agent | `design-reviewer` | Design director QA gate with a Ship / Fix first verdict |
| Skill | `design-system` | Headings, fonts, sizes, two-tone color, ribbon labels, branded icons, hero grid, footer year, anti AI-slop |
| Skill | `responsive-layout` | Mobile, tablet, desktop, ultrawide, tall screens; app-style mobile nav |
| Skill | `motion-animations` | Required animation set, easing, scroll reveals, reduced motion |
| Skill | `app-ui-patterns` | Dashboards, sidebars, tables, forms, toasts, empty/loading/error states, dark/light theme |
| Skill | `brand-identity` | Positioning line, palette, type pairing, logo usage, favicon and OG/social image set |
| Skill | `accessibility` | WCAG 2.2 AA: keyboard, focus, contrast, forms, dialogs |
| Skill | `design-qa` | Pre-ship checklist + `site-lint.mjs` automated rule checker |

### SEO specialist
| Type | Name | What it does |
|---|---|---|
| Agent | `seo-auditor` | Technical SEO audit, prioritized report and fixes |
| Agent | `seo-content-strategist` | Keyword research, topic clusters, briefs, blog posts, local SEO |
| Skill | `seo-optimization` | Titles, meta, canonical, Open Graph, JSON-LD, sitemap, robots, URLs |
| Skill | `technical-seo-audit` | Full audit checklist and report format |
| Skill | `content-seo` | Search intent, clusters, content briefs, E-E-A-T, programmatic and local SEO |

### Marketer
| Type | Name | What it does |
|---|---|---|
| Agent | `marketing-strategist` | Positioning, launch plans, tracking, CRO, email, growth experiments |
| Agent | `conversion-copywriter` | Headlines, CTAs, landing and pricing copy, meta text |
| Skill | `marketing-homepage` | Conversion-focused homepage blueprint and CTA rules |
| Skill | `copywriting-style` | No em dashes, banned filler words, tone, microcopy |
| Skill | `analytics-tracking` | Tool choice, event plan, UTM convention, server-side conversions, KPIs |
| Skill | `cro-experiments` | CRO audit, pricing and checkout patterns, A/B test method |
| Skill | `email-marketing` | Deliverability, templates, welcome/onboarding/win-back sequences |
| Skill | `launch-growth` | Positioning, 4-week launch plan, Product Hunt, social posts, growth loop |

### House rules every agent follows
- Branded icons for brands (simple-icons), one consistent UI icon set, no emoji icons
- Just a heading, never a small sub-heading or eyebrow label stacked above it
- Fonts that fit the product (Inter by default), small professional font sizes
- No green labels with blinking dots; small labels use ribbon style, not rounded pills
- No em dashes in any content
- Responsive on desktop, ultrawide, long screens, tablet and mobile
- Mobile navigation looks like a mobile app (compact top bar + bottom tab bar)
- SEO optimized and technical SEO audited
- Rate limits on most requests, sized to what each request really needs, with bounded memory
- Animations always included, with reduced-motion support
- No AI-slop layouts
- Footer always present, with the year generated automatically
- Fast loading (Lighthouse mobile 90+), `cursor: pointer` on everything clickable
- Marketing-ready homepage, two-tone color layouts (dark theme with neon accent by default)
- Never invent testimonials, stats, logos or search volumes; mark them `[TODO]`

---

## Install

### Requirements
- [Claude Code](https://docs.claude.com/en/docs/claude-code) installed
- Node.js 18+ (only for the lint script)

### 1. Clone
```bash
git clone https://github.com/rnamocot/zendz-claude-agents.git
cd zendz-claude-agents
```

### 2. Install globally (all projects)
Windows (PowerShell):
```powershell
powershell -ExecutionPolicy Bypass -File .\install.ps1
```
macOS / Linux / Git Bash:
```bash
chmod +x install.sh && ./install.sh
```
This copies the agents to `~/.claude/agents/` and the skills to `~/.claude/skills/`. Files with the same names are overwritten; anything else in `~/.claude` is left alone.

### 3. Turn the rules on everywhere (recommended)
Skills load when a task matches them. To make the house rules apply to **every** task, append the contents of [`CLAUDE.md`](CLAUDE.md) to your global `~/.claude/CLAUDE.md`, and change the lint path to `~/.claude/skills/design-qa/scripts/site-lint.mjs`.

### Alternative: one project only
Copy the `.claude/` folder and `CLAUDE.md` into the root of a single project. They apply only there and can be committed so your team shares them.

---

## Usage

Start Claude Code in any project:
```bash
claude
```

### Let Claude pick
Describe the task. Claude matches it to the right agent and loads the matching skills automatically.
```
Build a SaaS app for booking appointments with Stripe payments
Build a marketing homepage for my invoicing app
Why is my landing page slow on mobile?
Plan the launch for next month
```

### Call an agent by name
**Full-stack**
```
Use fullstack-engineer to add team invites with email, roles and tests
Use backend-guardian to add rate limits to all API routes
Ask performance-optimizer to get Lighthouse mobile above 90
```
**Design**
```
Use senior-web-designer to redesign the hero with an animated grid background
Use senior-web-designer to build the dashboard layout with a mobile bottom tab bar
Have design-reviewer QA the homepage before I ship
```
**SEO**
```
Run seo-auditor on this site and fix everything critical
Have seo-content-strategist build a topic cluster and 10 content briefs for "invoice software"
```
**Marketing**
```
Have marketing-strategist set up conversion tracking and a launch plan
Have marketing-strategist write a 4-email onboarding sequence
Have conversion-copywriter rewrite the pricing page copy
```
Run `/agents` inside Claude Code to see and manage them.

### Call a skill directly
```
/design-system   /api-design   /technical-seo-audit   /cro-experiments   /launch-growth
```

### Typical project flow
1. `fullstack-engineer` sets up the stack, data model and APIs
2. `senior-web-designer` designs the homepage and app UI
3. `conversion-copywriter` + `seo-content-strategist` write the copy and content
4. `backend-guardian` locks down every endpoint
5. `seo-auditor` + `performance-optimizer` audit and fix
6. `design-reviewer` gives the final Ship / Fix first verdict
7. `marketing-strategist` sets up tracking and runs the launch

---

## Lint script

`site-lint.mjs` checks a codebase for house rule violations. No dependencies.

```bash
# after global install
node ~/.claude/skills/design-qa/scripts/site-lint.mjs ./src

# from this repo
node .claude/skills/design-qa/scripts/site-lint.mjs ./src

# JSON output
node ~/.claude/skills/design-qa/scripts/site-lint.mjs ./src --json
```

| Level | Checks |
|---|---|
| Error | Em dashes, hardcoded footer year, no `cursor: pointer` rule, `<img>` without alt, missing viewport / meta description / `lang` |
| Warning | Image without width/height, pill badges, pulsing or blinking dots, eyebrow label above a heading, `onClick` on a div, `outline: none` without focus style, `100vh`, no reduced-motion handling, no animations, no footer, no canonical |

It exits with code `1` when there are errors, so it works in CI:

```yaml
# .github/workflows/site-lint.yml
name: site-lint
on: [push, pull_request]
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: curl -fsSL https://raw.githubusercontent.com/rnamocot/zendz-claude-agents/main/.claude/skills/design-qa/scripts/site-lint.mjs -o site-lint.mjs
      - run: node site-lint.mjs ./src
```

---

## Customize

- **Brand colors**: edit the token block in `.claude/skills/design-system/SKILL.md` (`--bg`, `--accent`, ...).
- **Fonts**: change the font table or the Inter default in the same file.
- **Default stack**: edit the table in `.claude/skills/fullstack-architecture/SKILL.md`.
- **Rate limits**: tune the tier table in `.claude/skills/rate-limiting/SKILL.md`.
- **New rules**: add a line to the agent's house rules and to the matching skill, then run the installer again.

After any edit, run `install.ps1` / `install.sh` again to update `~/.claude`.

## Uninstall
```bash
rm -f ~/.claude/agents/{fullstack-engineer,backend-guardian,performance-optimizer,senior-web-designer,design-reviewer,seo-auditor,seo-content-strategist,marketing-strategist,conversion-copywriter}.md
rm -rf ~/.claude/skills/{fullstack-architecture,api-design,database-design,testing-quality,devops-deployment,rate-limiting,web-security,performance-speed,design-system,responsive-layout,motion-animations,app-ui-patterns,brand-identity,accessibility,design-qa,seo-optimization,technical-seo-audit,content-seo,marketing-homepage,copywriting-style,analytics-tracking,cro-experiments,email-marketing,launch-growth}
```
Then remove the house rules section from `~/.claude/CLAUDE.md` if you added it.

## Project structure
```
zendz-claude-agents/
├── .claude/
│   ├── agents/              # 9 agents
│   └── skills/              # 24 skills (each has SKILL.md)
│       └── design-qa/scripts/site-lint.mjs
├── CLAUDE.md                # house rules summary
├── install.ps1              # Windows installer
├── install.sh               # macOS / Linux installer
└── README.md
```

## Contributing
Issues and pull requests are welcome. Keep rules specific and checkable, and keep all content free of em dashes (the linter will catch them).
