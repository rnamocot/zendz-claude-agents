<?php
/**
 * Plugin Name:       __PLUGIN_NAME__
 * Plugin URI:        __PLUGIN_URI__
 * Description:       __DESCRIPTION__
 * Version:           0.1.0
 * Requires at least: 6.5
 * Requires PHP:      7.4
 * Author:            __AUTHOR__
 * Author URI:        __AUTHOR_URI__
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       __PLUGIN_SLUG__
 * Domain Path:       /languages
 *
 * @package __NAMESPACE__
 */

defined( 'ABSPATH' ) || exit;

define( '__PREFIX_UPPER___VERSION', '0.1.0' );
define( '__PREFIX_UPPER___FILE', __FILE__ );
define( '__PREFIX_UPPER___DIR', plugin_dir_path( __FILE__ ) );
define( '__PREFIX_UPPER___URL', plugin_dir_url( __FILE__ ) );

if ( file_exists( __DIR__ . '/vendor/autoload.php' ) ) {
	require_once __DIR__ . '/vendor/autoload.php';
} else {
	add_action(
		'admin_notices',
		static function () {
			echo '<div class="notice notice-error"><p>' . esc_html__( '__PLUGIN_NAME__ is missing its dependencies. Run composer install or reinstall the plugin.', '__PLUGIN_SLUG__' ) . '</p></div>';
		}
	);
	return;
}

// Freemius (Pro licensing and updates). Loads only when the SDK is installed.
require_once __DIR__ . '/src/Support/freemius.php';

register_activation_hook( __FILE__, array( \__NAMESPACE__\Plugin::class, 'activate' ) );
register_deactivation_hook( __FILE__, array( \__NAMESPACE__\Plugin::class, 'deactivate' ) );

add_action(
	'plugins_loaded',
	static function () {
		( new \__NAMESPACE__\Plugin() )->boot();
	}
);
