<?php
/**
 * Plugin bootstrap: wires services to hooks. Keep logic in the services.
 *
 * @package __NAMESPACE__
 */

namespace __NAMESPACE__;

use __NAMESPACE__\Admin\Settings;
use __NAMESPACE__\Rest\Routes;
use __NAMESPACE__\Support\Options;

defined( 'ABSPATH' ) || exit;

/**
 * Main plugin class.
 */
final class Plugin {

	const DB_VERSION = '1';

	/**
	 * Register hooks for every service.
	 */
	public function boot(): void {
		load_plugin_textdomain( '__PLUGIN_SLUG__', false, dirname( plugin_basename( __PREFIX_UPPER___FILE ) ) . '/languages' );

		( new Settings() )->register();
		( new Routes() )->register();

		if ( is_admin() ) {
			$this->maybe_upgrade();
		}

		/**
		 * Fires after __PLUGIN_NAME__ has loaded. Extensions and the Pro version hook in here.
		 */
		do_action( '__PREFIX___loaded' );
	}

	/**
	 * Activation: defaults, tables, cron. Never output anything here.
	 */
	public static function activate(): void {
		if ( false === get_option( Options::KEY ) ) {
			add_option( Options::KEY, Options::defaults(), '', false );
		}
		self::install_tables();
		update_option( '__PREFIX___db_version', self::DB_VERSION, false );
	}

	/**
	 * Deactivation: clear scheduled events and caches. Keep data.
	 */
	public static function deactivate(): void {
		wp_clear_scheduled_hook( '__PREFIX___daily' );
	}

	/**
	 * Run upgrade routines once when the stored DB version is older.
	 */
	private function maybe_upgrade(): void {
		if ( get_option( '__PREFIX___db_version' ) !== self::DB_VERSION ) {
			self::install_tables();
			update_option( '__PREFIX___db_version', self::DB_VERSION, false );
		}
	}

	/**
	 * Create or update custom tables with dbDelta.
	 */
	private static function install_tables(): void {
		global $wpdb;
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';

		$table   = $wpdb->prefix . '__PREFIX___items';
		$charset = $wpdb->get_charset_collate();

		dbDelta(
			"CREATE TABLE {$table} (
				id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
				user_id bigint(20) unsigned NOT NULL DEFAULT 0,
				data longtext NOT NULL,
				created_at datetime NOT NULL,
				PRIMARY KEY  (id),
				KEY user_id (user_id),
				KEY created_at (created_at)
			) {$charset};"
		);
	}
}
