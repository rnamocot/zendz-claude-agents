---
name: wp-plugin-release
description: Releasing free and Pro WordPress plugins: WordPress.org guidelines and submission, readme.txt, SVN deploy, plugin assets, versioning and changelog, Freemius Pro deployment, licensing, automatic updates, upsell rules and release checklist. Use when preparing a plugin release, submitting to WordPress.org, writing readme.txt, or setting up Freemius free/Pro distribution.
---

# Free and Pro Plugin Release

## Distribution model
- **Free**: WordPress.org directory (discovery, trust, reviews, auto-updates by WordPress).
- **Pro**: sold through Freemius on the WebTarsier site; license keys, automatic updates, trials, renewals, refunds and taxes handled by Freemius.
- One codebase. Freemius generates the free build by stripping `__premium_only` code; upload the free build to WordPress.org, Pro is delivered by Freemius.

## WordPress.org guidelines that matter most
- **No trialware**: the free plugin cannot include locked, time-limited or crippled features that need payment. Pro code must not ship in the free zip. Upsell links and a "Pro" tab describing Pro features are allowed.
- GPL-compatible license for all code and assets.
- No tracking or external calls without clear disclosure and **opt-in** (Freemius opt-in counts, must be skippable). Document every external service in `readme.txt` under "External services" (what, when, what data, terms and privacy links).
- No admin hijacking: notices dismissible, no persistent nags, no dashboard widgets that cannot be removed, no changing other plugins' behavior without consent.
- No obfuscated code; human-readable source included (or a link to it) for built JS.
- Trademarks: do not start the slug or name with another brand ("Contact Form 7 Leads" is not allowed; "WebTarsier Leads for Contact Form 7" is).
- Use WordPress-bundled libraries (jQuery, React via `wp-element`) instead of bundling your own copies.
- Unique prefixes, `Requires at least`, `Requires PHP`, `Tested up to` present and accurate.

## readme.txt essentials
```
=== WebTarsier Leads for Contact Form 7 ===
Contributors: webtarsier
Tags: contact form 7, leads, crm, cf7, form submissions
Requires at least: 6.5
Tested up to: 6.9
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Short description, 150 characters max, no markup, keyword first.

== Description ==
== Installation ==
== Frequently Asked Questions ==
== Screenshots ==
== External services ==
== Changelog ==
== Upgrade Notice ==
```
- Max 5 tags. Description: problem, features (free), "Pro features" section with link, real use cases, keywords naturally used (this is your WordPress.org SEO).
- No em dashes (house rule). Plain, specific copy (`copywriting-style`).

## Assets (`.wordpress-org/` folder deployed to SVN `assets/`)
Banner `772x250` and `1544x500`, icon `128x128` and `256x256` (or SVG), screenshots `screenshot-1.png` ... matching the `== Screenshots ==` captions, optional `blueprints/blueprint.json` for the WordPress.org live preview (WordPress Playground).

## Versioning and changelog
- SemVer: patch = fixes, minor = features, major = breaking changes or raised requirements.
- Bump version in: main plugin header, version constant, `readme.txt` Stable tag, `package.json`.
- Changelog entries grouped as New, Improved, Fixed, Security. Same entries on the website changelog page.

## Deploy
**Freemium plugins (free + Pro in one codebase):**
1. Tag `vX.Y.Z` in GitHub. The template's `release.yml` checks the version matches, builds the **full** zip (free + Pro code) and attaches it to a GitHub release.
2. Upload the full zip to Freemius (dashboard or deploy API). Freemius generates the **Pro** version (delivered to customers with automatic updates) and the **free** version (all `__premium_only` code stripped).
3. Release Pro to the beta channel first, then to everyone.
4. Download the Freemius-generated **free** zip, unzip it and commit that to WordPress.org SVN `trunk`, then copy to `tags/X.Y.Z` (`svn cp trunk tags/X.Y.Z`). Never deploy the git repo or the full zip to WordPress.org: it contains Pro code (trialware violation).
5. Readme and `.wordpress-org/` asset-only changes can go straight to SVN `trunk` and `assets/`.

**Free-only plugins (no Pro code):** tag `vX.Y.Z` and let `10up/action-wordpress-plugin-deploy` push the repo (minus `.distignore`) to SVN trunk + tag + assets (secrets `SVN_USERNAME`, `SVN_PASSWORD`).
- First WordPress.org submission: manual review takes days to weeks; submit the free build zip, reply to reviewer emails quickly, fix every point.

## Licensing and Pro experience
- Plans: Single site, 5 sites, Unlimited (agency); annual with renewal discount, optional lifetime; free trial 7 to 14 days without card if margins allow.
- Bundle: "WebTarsier All Plugins" plan in Freemius.
- In-plugin: Freemius account/upgrade pages under the plugin menu, license activation, clear Pro badges (ribbon style, per design rules) on locked settings only in the Pro tab.
- Refund policy (14 or 30 days) stated on pricing page and checkout.

## Release checklist
- [ ] `wp-plugin-testing` gate green (PHPCS, PHPStan, PHPUnit matrix, Plugin Check, e2e)
- [ ] Version bumped everywhere, changelog written
- [ ] `Tested up to` = latest WordPress
- [ ] Free build verified: no Pro code, no fatal without Pro, upsells allowed only
- [ ] Pro build verified with a test license, update from previous Pro version works
- [ ] Translations template regenerated (`wp i18n make-pot`)
- [ ] Website: changelog, docs and plugin page updated; announcement email/post prepared
