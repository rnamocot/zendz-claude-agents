---
name: wordpress-plugin-dev
description: Senior WordPress plugin development standards for free and Pro (freemium) plugins. Use when creating, scaffolding, extending or refactoring any WordPress plugin, including Contact Form 7 add-ons, security, caching, calculators, lead capture, API integrations, MCP connectors, Gutenberg blocks, admin settings pages and REST endpoints. Includes a plugin starter template and scaffold script.
---

# WordPress Plugin Development

Build plugins that pass WordPress.org review, never break a site, load nothing they do not need, and can ship a free and a Pro version from one codebase.

## Start a new plugin from the template
```bash
node ~/.claude/skills/wordpress-plugin-dev/scripts/new-plugin.mjs \
  --name "WebTarsier CF7 Leads" --slug webtarsier-cf7-leads \
  --namespace "WebTarsier\\CF7Leads" --prefix wtcf7l --out ./webtarsier-cf7-leads
```
(From the repo: `.claude/skills/wordpress-plugin-dev/scripts/new-plugin.mjs`. Only `--name` is required; slug, namespace and prefix are derived if omitted.) Then `composer install && npm install && npx wp-env start` (needs Docker running) and `npm run test:php`.

The template includes:
- Main plugin file with headers, PSR-4 autoload, bootstrap class, activation/upgrade/deactivation, custom table via `dbDelta`
- Settings page (Settings API, sanitize callback, autoload off), REST routes (public submit with nonce, validation, honeypot and rate limit; admin-only list with `%i` prepared query), `uninstall.php` with multisite and "keep data" support
- Freemius loader (`src/Support/freemius.php`) that only runs when the SDK is installed
- PHPCS (WordPress Coding Standards + PHPCompatibilityWP 7.4+), PHPStan 2 with WordPress extension, PHPUnit tests for permissions, nonce, validation and 429
- `wp-env`, `@wordpress/scripts`, `readme.txt` with "External services", `.distignore`, CI (lint, PHP 7.4 to 8.4 x WP 6.5/latest matrix, Plugin Check) and release workflow
The generated plugin passes PHPCS and PHPStan with zero issues out of the box; keep it that way. Add `assets/src/` + a `build` script when the plugin needs JS.

## Baseline requirements
- **Requires PHP 7.4+** (test up to 8.4), **Requires at least** WordPress = current minus 2 major versions. Declare both in the plugin header and `readme.txt`.
- Unique prefix everywhere: PHP namespace, option names, hooks, transients, DB tables, CSS classes, JS globals, REST namespace (`webtarsier-cf7-leads/v1`), text domain = plugin slug.
- Every PHP file starts with `defined( 'ABSPATH' ) || exit;`.
- Follow WordPress Coding Standards (PHPCS) and `wordpress-security` for every input, output and query.
- Translations: all strings through `__()`, `esc_html__()`, `_n()` with the plugin text domain; JS strings with `@wordpress/i18n` and `wp_set_script_translations()`.

## Structure
```
plugin-slug/
  plugin-slug.php        # headers, constants, autoload, bootstrap only
  uninstall.php          # removes options, tables, cron, transients (respect a "keep data" setting)
  src/
    Plugin.php           # wires hooks; no logic in the main file
    Admin/               # settings pages, notices, list tables
    Rest/                # REST controllers
    Integrations/        # CF7, WooCommerce, third-party APIs
    Pro/                 # Pro-only features (stripped from the free build)
    Support/             # helpers: Options, RateLimiter, Logger, Http
  assets/src/            # JS/CSS sources (built with @wordpress/scripts)
  build/                 # compiled assets (committed in releases, not in git)
  languages/
  templates/             # PHP view partials, overridable via theme if it makes sense
  tests/
```
- Composer PSR-4 autoload. Prefix third-party dependencies (Strauss or PHP-Scoper) so they cannot clash with other plugins.
- No singletons with global state soup: a small bootstrap that instantiates services and registers hooks.

## Lifecycle
- `register_activation_hook`: create tables (`dbDelta`), set default options, schedule cron, store DB version. Never output anything.
- `register_deactivation_hook`: clear cron and caches. Do not delete data.
- `uninstall.php`: delete data only if the user has not opted to keep it. Handle multisite (loop sites).
- DB migrations: compare stored `db_version` on `plugins_loaded` (admin only) and run upgrade routines once.

## Data
- Settings: one array option per plugin via Settings API or `register_setting` with `sanitize_callback` and `show_in_rest` schema. **`autoload` off** for anything large or not needed on every request.
- Custom post types for user-facing content; **custom tables** for high-volume records (leads, logs, submissions) with indexes.
- Transients or object cache for remote API responses; always with expiry.
- Secrets (API keys) never output in HTML; mask in the UI; allow defining in `wp-config.php` constants.

## Performance
- Load assets only on the screens/pages that need them (`admin_enqueue_scripts` with `$hook_suffix` check; front end only where a shortcode/block is present).
- No queries or remote calls on every page load. Remote calls with `wp_remote_get/post`, timeout 5 to 10s, cached.
- Heavy work in WP-Cron or Action Scheduler (bundled with WooCommerce; use it for queues and retries).
- Do not add front-end CSS/JS globally. No jQuery for new code.

## Admin UI
- Use `@wordpress/components` + `@wordpress/data`/`@wordpress/api-fetch` (React) for rich settings, or Settings API for simple ones. Match WP admin look; brand only lightly.
- One top-level menu for all WebTarsier plugins (shared "WebTarsier" menu) with each plugin as a submenu, or nest under Settings/Tools for single-feature plugins.
- Notices: dismissible, shown only to users with capability, only on relevant screens. No full-screen nags.
- Upsell in the free version: a clear "Pro" tab or inline "Available in Pro" with a link. Never lock or cripple features that the free plugin already provides (WordPress.org guideline: no trialware).

## Free and Pro from one codebase (Freemius)
- Integrate the Freemius SDK (`vendor/freemius/wordpress-sdk`), init in a single helper (`src/Support/Freemius.php`).
- Wrap Pro code: `if ( wtcf7l_fs()->is__premium_only() ) { ... }` and name Pro files with `__premium_only` (for example `src/Pro/Exports__premium_only.php`). Freemius strips these when generating the free build for WordPress.org.
- Feature gates use `can_use_premium_code()` or plan checks, never license string parsing of your own.
- Freemius opt-in for usage data must be optional and disclosed (WordPress.org requirement).
- Pro is a separate plugin slug only if needed; prefer one plugin with Freemius-managed Pro code.

## Plugin-type notes
- **Contact Form 7 add-ons**: check CF7 is active (`class_exists( 'WPCF7' )`) and show a notice if not. Hooks: `wpcf7_before_send_mail`, `wpcf7_mail_sent`, `wpcf7_submit`, `wpcf7_validate_{type}` filters, `wpcf7_add_form_tag` for custom tags, `wpcf7_editor_panels` for a settings tab per form. Read submissions with `WPCF7_Submission::get_instance()`. Store leads in a custom table; send to CRMs via background jobs.
- **Security plugins**: never lock admins out (emergency disable constant in `wp-config.php`), log to a custom table with rotation, rate limit login attempts per IP + username, respect proxies only when configured.
- **Caching plugins**: write cache files with `WP_Filesystem`, provide a clean purge on post save/comment/theme switch, exclude logged-in users, cart/checkout/my-account, and query strings by default. Drop-ins (`advanced-cache.php`, `object-cache.php`) installed and removed safely with a check that they are yours.
- **Calculators and lead forms**: a block + shortcode, calculations in JS with the same logic validated in PHP, submissions through a REST route with nonce, rate limit and spam honeypot.
- **API integrations**: credentials in options (masked) or constants, `wp_remote_*` with timeouts, retries via Action Scheduler, webhook endpoints verify signatures.
- **MCP connector**: expose site capabilities to AI agents through the WordPress Abilities API and the official WordPress MCP Adapter where available. Every ability declares input/output schema, a `permission_callback` mapped to WP capabilities, and is rate limited and logged. Default to read-only abilities; write abilities opt-in per site. Authenticate with application passwords or OAuth, never shared secrets in URLs.
- **WooCommerce add-ons and payment gateways**: see `woocommerce-dev`.

## Blocks
`block.json` metadata, `@wordpress/create-block` structure, server-side rendering only when needed, `viewScriptModule` for front-end interactivity (Interactivity API) instead of shipping React to visitors.

## Before calling a feature done
PHPCS clean, PHPUnit passing, Plugin Check passing, works with `WP_DEBUG` on and zero notices, works on the minimum PHP and WP versions, uninstall leaves nothing behind. See `wp-plugin-testing`.
