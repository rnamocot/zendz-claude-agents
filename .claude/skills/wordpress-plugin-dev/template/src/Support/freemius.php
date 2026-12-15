<?php
/**
 * Freemius SDK bootstrap for free + Pro licensing and updates.
 *
 * Replace the placeholder IDs with the values from the Freemius dashboard.
 * Pro-only code goes in files named *__premium_only.php or inside
 * `if ( __PREFIX___fs()->is__premium_only() )` blocks so Freemius strips it from the free build.
 *
 * @package __NAMESPACE__
 */

defined( 'ABSPATH' ) || exit;

if ( ! function_exists( '__PREFIX___fs' ) && file_exists( dirname( __DIR__, 2 ) . '/vendor/freemius/wordpress-sdk/start.php' ) ) {

	/**
	 * Freemius instance for __PLUGIN_NAME__.
	 *
	 * @return Freemius
	 */
	function __PREFIX___fs() {
		global $__PREFIX___fs;

		if ( ! isset( $__PREFIX___fs ) ) {
			require_once dirname( __DIR__, 2 ) . '/vendor/freemius/wordpress-sdk/start.php';

			$__PREFIX___fs = fs_dynamic_init(
				array(
					'id'               => '00000',              // TODO: Freemius plugin ID.
					'slug'             => '__PLUGIN_SLUG__',
					'type'             => 'plugin',
					'public_key'       => 'pk_TODO',            // TODO: Freemius public key.
					'is_premium'       => true,
					'premium_suffix'   => 'Pro',
					'has_addons'       => false,
					'has_paid_plans'   => true,
					'is_org_compliant' => true,                 // Keeps the free build WordPress.org compliant.
					'menu'             => array(
						'slug'    => '__PLUGIN_SLUG__',
						'support' => false,
					),
				)
			);
		}

		return $__PREFIX___fs;
	}

	__PREFIX___fs();
	do_action( '__PREFIX___fs_loaded' );
}
