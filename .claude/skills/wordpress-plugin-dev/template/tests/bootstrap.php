<?php
/**
 * PHPUnit bootstrap. Runs inside wp-env: npm run test:php
 *
 * @package __NAMESPACE__
 */

$__PREFIX___tests_dir = getenv( 'WP_TESTS_DIR' );
if ( ! $__PREFIX___tests_dir ) {
	$__PREFIX___tests_dir = '/wordpress-phpunit';
}

require_once dirname( __DIR__ ) . '/vendor/yoast/phpunit-polyfills/phpunitpolyfills-autoload.php';
require_once $__PREFIX___tests_dir . '/includes/functions.php';

tests_add_filter(
	'muplugins_loaded',
	static function () {
		require dirname( __DIR__ ) . '/__PLUGIN_SLUG__.php';
	}
);

require $__PREFIX___tests_dir . '/includes/bootstrap.php';
