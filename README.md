# zendz-claude-agents

A [Claude Code](https://claude.com/claude-code) kit that gives you a senior team in one install: a **full-stack developer**, a **designer**, an **SEO specialist** and a **marketer**.

14 agents and 38 skills that build, review, rank and grow everything from marketing sites and WordPress plugins to large-scale apps, to the same standard every time: two-tone, animated, responsive on every device, SEO audited, fast, secure, rate limited, observable and marketing ready.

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
| Skill | `frontend-architecture` | Server state, component library + Storybook, error boundaries, long lists, real-time, i18n, uploads |

### Large-scale apps (architecture, reliability, quality)
| Type | Name | What it does |
|---|---|---|
| Agent | `software-architect` | System design, module boundaries, scaling plans and ADRs before building |
| Agent | `sre-engineer` | Production readiness, CI/CD, infrastructure as code, monitoring, SLOs, incidents, cost |
| Agent | `qa-engineer` | Test strategy, e2e, contract, load and authorization tests, flaky test fixes |
| Skill | `system-architecture` | Modular monolith first, when to split services, monorepo (Turborepo), scaling path, ADRs |
| Skill | `background-jobs` | Queues, retries, idempotent jobs, dead-letter queues, cron, outbox pattern, workflows |
| Skill | `caching-strategy` | CDN, HTTP, framework, Redis and in-process caches, invalidation, stampede protection |
| Skill | `authz-multitenancy` | Roles and permissions, tenant isolation, row level security, audit logs, API keys, SSO/SCIM |
| Skill | `scaling-data` | Pooling, read replicas, partitioning, zero-downtime migrations, search engines, analytics DB |
| Skill | `observability-sre` | Logs, metrics, OpenTelemetry traces, SLOs, alerts, feature flags, canary, incidents |
| Skill | `data-privacy-compliance` | GDPR, CCPA, PH Data Privacy Act, data export/delete, retention, SOC 2 readiness |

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

### WordPress plugin developer (free + Pro)
| Type | Name | What it does |
|---|---|---|
| Agent | `wordpress-plugin-engineer` | Builds free and Pro plugins: CF7 add-ons, security, caching, WooCommerce, gateways, calculators, leads, APIs, MCP connectors |
| Agent | `wp-plugin-reviewer` | Security and WordPress.org guidelines review with a Ship / Fix first verdict |
| Skill | `wordpress-plugin-dev` | Plugin architecture, lifecycle, data, admin UI, blocks, Free vs Pro with Freemius, plugin-type notes + **starter template and scaffold script** |
| Skill | `wordpress-security` | Capabilities, nonces, sanitize, escape, prepared SQL, REST permissions, files, rate limiting |
| Skill | `woocommerce-dev` | HPOS and block checkout compatibility, payment gateways (classic + blocks), add-ons, webhooks |
| Skill | `wp-plugin-testing` | PHPCS, PHPStan, PHPUnit with wp-env, Playwright, Plugin Check, PHP/WP/Woo matrix |
| Skill | `wp-plugin-release` | WordPress.org guidelines (no trialware), readme.txt, assets, Freemius free/Pro deploy, release checklist |
| Skill | `plugin-marketplace-site` | Plugin shop site on WordPress: product pages, Free vs Pro table, pricing, Playground demos, docs, account |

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
- Animations always included, with reduced-motion support (rich on marketing pages, subtle in app screens)
- No AI-slop layouts
- Footer on every public page, with the year generated automatically
- Fast loading (Lighthouse mobile 90+), `cursor: pointer` on everything clickable
- Marketing-ready homepage, two-tone color layouts (dark theme with neon accent by default)
- WordPress plugins are secure on every entry point, ship a fully working free version and keep Pro code out of it
- Large apps are planned first: modular monolith, background jobs, layered caching, server-side authorization, observability and privacy built in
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
**Large-scale app**
```
Use software-architect to design a multi-tenant B2B app for 100k users. Write ADRs and a phased plan.
Have sre-engineer run a production readiness review and set up monitoring and alerts
Have qa-engineer write the authorization test matrix and a k6 load test for the API
```
**WordPress plugins**
```
Use wordpress-plugin-engineer to scaffold "WebTarsier Leads for Contact Form 7" and plan the Free vs Pro features
Use wordpress-plugin-engineer to build a PayMongo payment gateway for WooCommerce with block checkout support
Have wp-plugin-reviewer review the plugin before I submit it to WordPress.org
```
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
1. `software-architect` designs the system (large apps) and writes ADRs
2. `fullstack-engineer` sets up the stack, data model and APIs
3. `senior-web-designer` designs the homepage and app UI
4. `conversion-copywriter` + `seo-content-strategist` write the copy and content
5. `backend-guardian` locks down every endpoint, `qa-engineer` adds the test suites
6. `seo-auditor` + `performance-optimizer` audit and fix
7. `design-reviewer` gives the final Ship / Fix first verdict, `sre-engineer` signs off production readiness
8. `marketing-strategist` sets up tracking and runs the launch

---

## WordPress plugin starter

Create a new plugin that already passes PHPCS (WordPress Coding Standards) and PHPStan:
```bash
node ~/.claude/skills/wordpress-plugin-dev/scripts/new-plugin.mjs --name "WebTarsier CF7 Leads" \
  --slug webtarsier-cf7-leads --namespace "WebTarsier\\CF7Leads" --prefix wtcf7l
cd webtarsier-cf7-leads
composer install && npm install
npx wp-env start      # local WordPress at http://localhost:8888 (needs Docker)
npm run test:php      # PHPUnit inside wp-env
composer phpcs && composer phpstan
```
Includes: PSR-4 bootstrap, settings page, REST routes with nonce + validation + rate limit, custom table, uninstall cleanup (multisite aware), Freemius loader for Pro, PHPUnit tests, `readme.txt`, CI (PHP 7.4 to 8.4 matrix + Plugin Check) and a release workflow.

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

### Modes and config
- `--mode=site` (default) for marketing and public sites: all checks.
- `--mode=app` for dashboards and app UI: skips page-level SEO, footer and animation checks.
- For large projects and monorepos, add a `.sitelintrc.json` in the project root (example in `.claude/skills/design-qa/sitelintrc.example.json`):
```json
{
  "mode": "app",
  "ignore": ["src/legacy/**", "**/*.stories.tsx"],
  "rules": { "use-dvh": "off", "img-dimensions": "error" }
}
```
Ignore patterns are relative to the config file. Rule levels: `off`, `info`, `warn`, `error`. In a monorepo, run it per app (`apps/web` in site mode, `apps/dashboard` in app mode).

### CI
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
rm -f ~/.claude/agents/{wordpress-plugin-engineer,wp-plugin-reviewer,software-architect,sre-engineer,qa-engineer,fullstack-engineer,backend-guardian,performance-optimizer,senior-web-designer,design-reviewer,seo-auditor,seo-content-strategist,marketing-strategist,conversion-copywriter}.md
rm -rf ~/.claude/skills/{wordpress-plugin-dev,wordpress-security,woocommerce-dev,wp-plugin-testing,wp-plugin-release,plugin-marketplace-site,system-architecture,background-jobs,caching-strategy,authz-multitenancy,scaling-data,observability-sre,data-privacy-compliance,frontend-architecture,fullstack-architecture,api-design,database-design,testing-quality,devops-deployment,rate-limiting,web-security,performance-speed,design-system,responsive-layout,motion-animations,app-ui-patterns,brand-identity,accessibility,design-qa,seo-optimization,technical-seo-audit,content-seo,marketing-homepage,copywriting-style,analytics-tracking,cro-experiments,email-marketing,launch-growth}
```
Then remove the house rules section from `~/.claude/CLAUDE.md` if you added it.

## Project structure
```
zendz-claude-agents/
├── .claude/
│   ├── agents/              # 14 agents
│   └── skills/              # 38 skills (each has SKILL.md)
│       ├── design-qa/scripts/site-lint.mjs
│       └── wordpress-plugin-dev/
│           ├── scripts/new-plugin.mjs
│           └── template/    # WordPress plugin starter
├── CLAUDE.md                # house rules summary
├── install.ps1              # Windows installer
├── install.sh               # macOS / Linux installer
└── README.md
```

## Contributing
Issues and pull requests are welcome. Keep rules specific and checkable, and keep all content free of em dashes (the linter will catch them).
