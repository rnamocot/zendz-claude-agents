---
name: wordpress-security
description: WordPress plugin and theme security rules: capability checks, nonces, sanitization, escaping, prepared SQL, REST permission callbacks, AJAX handlers, file uploads, remote requests, secrets and rate limiting. Use whenever writing or reviewing any WordPress PHP code that reads input, outputs data, queries the database, registers REST/AJAX endpoints or handles files.
---

# WordPress Security

Rule: **check capability, verify nonce, sanitize input, validate, escape output, prepare SQL.** Every time, no exceptions.

## 1. Access control
- Every admin action, AJAX handler, REST route and form handler checks a capability: `current_user_can( 'manage_options' )` (or a custom capability for your plugin). Never rely on `is_admin()` (it only means "admin area URL").
- REST routes always set `permission_callback`. Public routes use `'__return_true'` only when truly public, and then must be rate limited.
- Object-level checks: the user can edit *this* post/order/lead (`current_user_can( 'edit_post', $id )`).

## 2. CSRF: nonces
- Forms: `wp_nonce_field( 'wtx_save_settings', 'wtx_nonce' )` and `check_admin_referer( 'wtx_save_settings', 'wtx_nonce' )`.
- AJAX: `check_ajax_referer( 'wtx_action', 'nonce' )`.
- REST from the admin/editor: send `X-WP-Nonce` (`wp_create_nonce( 'wp_rest' )`), handled by core.
- Nonces are not authorization. Always pair with a capability check.

## 3. Input: sanitize then validate
- `wp_unslash()` first, then sanitize by type: `sanitize_text_field`, `sanitize_textarea_field`, `sanitize_email`, `sanitize_key`, `absint`, `(float)`, `esc_url_raw`, `sanitize_file_name`, `wp_kses_post` (rich HTML), `rest_sanitize_boolean`.
- Validate against allow-lists (`in_array( $v, $allowed, true )`). Reject, do not "fix", unexpected values.
- REST args: define `type`, `required`, `enum`, `sanitize_callback`, `validate_callback` in `register_rest_route` args.
- Never trust `$_SERVER['HTTP_X_FORWARDED_FOR']` unless the site owner configured a trusted proxy.

## 4. Output: escape late
- `esc_html()`, `esc_attr()`, `esc_url()`, `esc_textarea()`, `wp_kses_post()`, `esc_js()` (inline only), `wp_json_encode()` for data to JS (prefer `wp_add_inline_script` or `wp_localize_script`).
- Translated strings: `esc_html__()`, `esc_attr__()`, `esc_html_e()`.
- Escape at the moment of output, even for "safe" values from the DB.

## 5. Database
- `$wpdb->prepare()` for every query with variables: `%d`, `%f`, `%s`, `%i` (identifiers, WP 6.2+).
- `$wpdb->insert/update/delete` with format arrays.
- `LIKE` values through `$wpdb->esc_like()` then prepare.
- Never interpolate `$_GET`/`$_POST` into SQL, even after sanitizing.

## 6. Files
- Uploads via `wp_handle_upload()` with `mimes` allow-list and `wp_check_filetype_and_ext()`; size limits.
- Write files with `WP_Filesystem`; never into the plugin folder at runtime; protect upload subfolders with `index.php` and deny rules.
- No `include` of user-controlled paths (`validate_file()`, allow-lists).

## 7. Dangerous functions (do not use)
`eval`, `create_function`, `extract` on input, `unserialize` on untrusted data (use JSON), `shell_exec`/`exec`/`system`, `assert` with strings, `$$var` from input, `base64_decode` to hide code, remote code loading or auto-updating from non-WordPress.org/non-Freemius sources.

## 8. Remote requests
- `wp_safe_remote_get/post` for URLs that could be user-supplied (blocks SSRF to internal hosts), timeouts set, `sslverify` true.
- Verify webhook signatures (HMAC with `hash_equals`) before any processing.

## 9. Secrets and privacy
- API keys in options with `autoload` off, masked in UI, never in front-end HTML/JS, optionally from `wp-config.php` constants.
- Personal data (leads, form entries) registered with the WordPress privacy exporters/erasers (`wp_privacy_personal_data_exporters`, `..._erasers`) and suggested privacy policy text (`wp_add_privacy_policy_content`).

## 10. Abuse protection (rate limiting in WordPress)
```php
function wtx_rate_limited( string $bucket, int $limit, int $window ): bool {
    $ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : 'unknown';
    $key = 'wtx_rl_' . md5( $bucket . '|' . $ip );
    $hits = (int) get_transient( $key );
    if ( $hits >= $limit ) {
        return true;
    }
    set_transient( $key, $hits + 1, $window ); // uses object cache when available
    return false;
}
// In a public REST callback:
if ( wtx_rate_limited( 'lead_submit', 5, HOUR_IN_SECONDS ) ) {
    return new WP_Error( 'wtx_rate_limited', __( 'Too many requests. Try again later.', 'wtx' ), array( 'status' => 429 ) );
}
```
Size the limits per `rate-limiting` tiers (forms 3 to 5/hour/IP, logins 5/15 min, public reads generous). Add a honeypot field and optional Cloudflare Turnstile on public forms.

## Review checklist
- [ ] Every entry point (admin_post, AJAX, REST, shortcode attributes, block attributes, CF7 hooks, webhooks, cron) listed and checked for capability + nonce + sanitize + validate.
- [ ] Every `echo`/`printf`/template output escaped.
- [ ] Every query prepared.
- [ ] No dangerous functions; no obfuscated code.
- [ ] PHPCS `WordPress.Security` sniffs pass with no ignores unless justified in a comment.
