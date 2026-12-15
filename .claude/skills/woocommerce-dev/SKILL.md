---
name: woocommerce-dev
description: WooCommerce extension development: payment gateways (classic and block checkout), product add-ons, cart and checkout customization, order handling, HPOS compatibility, Store API, webhooks, emails and Action Scheduler. Use when building or reviewing any WooCommerce add-on, payment gateway or e-commerce feature in WordPress.
---

# WooCommerce Development

## Compatibility (required for every Woo extension)
- Plugin header: `WC requires at least: 8.0` and `WC tested up to: <latest>`, plus `Requires Plugins: woocommerce` (WP 6.5+ plugin dependencies).
- **HPOS (High-Performance Order Storage)**: never read orders with `get_post_meta` or `WP_Query` on `shop_order`. Use `wc_get_order()`, `$order->get_meta()`, `$order->update_meta_data()` + `$order->save()`, `wc_get_orders()`. Declare compatibility:
```php
add_action( 'before_woocommerce_init', function () {
    if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
        \Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', WTX_PLUGIN_FILE, true );
        \Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'cart_checkout_blocks', WTX_PLUGIN_FILE, true );
    }
} );
```
- **Block checkout**: the default checkout is block based. Every checkout field, fee or payment method must work in both classic (shortcode) and block checkout. Use the Store API and `woocommerce_store_api_*` hooks, `ExtendSchema`, and the Additional Checkout Fields API for custom fields.
- Check WooCommerce is active before loading; show an admin notice otherwise.

## Payment gateways
1. **Classic**: class extending `WC_Payment_Gateway` with `id`, `method_title`, `supports` (`products`, `refunds`, `tokenization` if applicable), `init_form_fields()`, `process_payment( $order_id )` returning `['result' => 'success', 'redirect' => ...]`, `process_refund()`. Register with `woocommerce_payment_gateways` filter.
2. **Blocks**: class extending `Automattic\WooCommerce\Blocks\Payments\Integrations\AbstractPaymentMethodType`, registered on `woocommerce_blocks_payment_method_type_registration`, with a JS `registerPaymentMethod()` (built with `@wordpress/scripts` + `@woocommerce/dependency-extraction-webpack-plugin`).
3. **Webhooks / IPN**: REST route or `woocommerce_api_{id}` endpoint, verify signature (HMAC + `hash_equals`), idempotent by provider event ID, update order with `payment_complete( $transaction_id )`, add order notes, respond 200 fast, heavy work in Action Scheduler.
4. **Never** store raw card data. Use the provider's hosted fields/redirect/tokens. Test mode toggle with separate keys. Log via `wc_get_logger()` with secrets redacted.
5. Philippines and SEA: PayMongo, Xendit, Maya, GCash (via aggregators), DragonPay. Support PHP currency, redirect-based e-wallet flows and delayed confirmation (order status `on-hold` until webhook).

## Product add-ons and cart
- Product fields: `woocommerce_before_add_to_cart_button` (render), `woocommerce_add_to_cart_validation`, `woocommerce_add_cart_item_data`, `woocommerce_get_item_data` (display), `woocommerce_before_calculate_totals` (price changes), `woocommerce_checkout_create_order_line_item` (save to order item meta).
- Price changes always recalculated server side; never trust a price from the browser.
- Make add-ons work with variable products, quantity changes, mini cart, Store API (blocks cart).

## Orders, emails, admin
- Custom order statuses registered for both CPT and HPOS screens.
- Custom emails extend `WC_Email`, templates overridable in themes (`woocommerce/emails/...`).
- Admin columns and meta boxes must support the HPOS orders screen (`woocommerce_page_wc-orders` hooks) and the legacy screen.

## Background work
Action Scheduler (`as_enqueue_async_action`, `as_schedule_recurring_action`) for syncs, webhooks follow-up, exports, emails. Group actions by plugin prefix.

## Testing
- Test with latest WooCommerce and the minimum declared version, HPOS on and off, classic and block checkout, guest and logged-in, coupons and taxes, refunds, multisite if supported.
- Playwright e2e on checkout with the gateway in test mode.
- Performance: no extra queries per cart item; cache remote rates.
