---
name: wp-plugin-testing
description: Testing and quality gates for WordPress plugins: PHPCS with WordPress Coding Standards, PHPCompatibility, PHPStan, PHPUnit with wp-env, Playwright e2e for the WP admin and front end, Plugin Check, version matrix (PHP and WordPress, WooCommerce), conflict and uninstall checks. Use when setting up CI for a plugin, before releases, or when fixing plugin bugs.
---

# WordPress Plugin Testing

## Static analysis (every commit)
- **PHPCS** with `WordPress` (WordPress Coding Standards), `PHPCompatibilityWP` (testVersion `7.4-`), and the text domain + prefix configured in `phpcs.xml.dist`. `composer phpcs`, auto-fix with `composer phpcbf`.
- **PHPStan** level 5+ with `szepeviktor/phpstan-wordpress` (and `php-stubs/woocommerce-stubs` for Woo add-ons).
- **JS/CSS**: `wp-scripts lint-js`, `wp-scripts lint-style`.

## Unit and integration tests
- **PHPUnit** + `yoast/phpunit-polyfills` + `wp-phpunit/wp-phpunit`, running inside `wp-env` (`npx wp-env run tests-cli --env-cwd=wp-content/plugins/<slug> vendor/bin/phpunit`).
- Test: sanitization and validation, capability and nonce checks (expect failure for subscribers/guests), REST routes (`rest_do_request`) including 401/403/429, DB migrations, uninstall cleanup, CF7/WooCommerce hook behavior.
- Factories: `self::factory()->user->create( [ 'role' => 'editor' ] )`, posts, terms; WooCommerce helpers for products and orders.

## End to end
- Playwright with `@wordpress/e2e-test-utils-playwright` (admin login, `requestUtils.activatePlugin`, block editor helpers).
- Cover: activation with no errors, settings save, main user flow (form submit creates a lead, calculator result, gateway checkout in test mode), deactivation, uninstall.

## Plugin Check (required before WordPress.org release)
`wp plugin install plugin-check --activate && wp plugin check <slug>` (or run in CI). Fix all errors and review warnings: escaping, prefixing, trademarks, readme headers, file types, external calls.

## Matrix (CI)
| Axis | Values |
|---|---|
| PHP | 7.4, 8.1, 8.3, 8.4 |
| WordPress | minimum supported, latest, nightly (allowed to fail) |
| WooCommerce (Woo add-ons) | minimum supported, latest; HPOS on and off; classic and block checkout |
| Multisite | single and network activated (if supported) |

## Manual release checks
- [ ] `WP_DEBUG`, `WP_DEBUG_LOG`, `SCRIPT_DEBUG` on: zero notices, warnings, deprecations, JS console errors.
- [ ] Fresh install, upgrade from previous version (data migrated), downgrade does not fatal.
- [ ] Works with popular plugins: Yoast/Rank Math, Elementor, WooCommerce, WP Rocket/LiteSpeed Cache, Wordfence, WPML/Polylang, Contact Form 7 (for CF7 add-ons).
- [ ] Works with a block theme (Twenty Twenty-Five) and a classic theme.
- [ ] Query Monitor: no slow or duplicate queries, no assets loaded on unrelated pages.
- [ ] Uninstall removes all options, tables, cron events, transients and files (unless "keep data" is on).
- [ ] Free build (Freemius-generated) works alone and contains no Pro code; Pro build activates with a test license.

## CI gate
`composer validate` -> `phpcs` -> `phpstan` -> `phpunit (matrix)` -> `build assets` -> `plugin check` -> `e2e` -> build zip artifact.
