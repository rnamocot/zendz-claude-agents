<?php
/**
 * Uninstall: remove plugin data unless the user chose to keep it.
 *
 * @package __NAMESPACE__
 */

defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

/**
 * Remove data for the current site.
 */
function __PREFIX___uninstall_site() {
	global $wpdb;

	$settings = get_option( '__PREFIX___settings', array() );
	if ( is_array( $settings ) && ! empty( $settings['keep_data'] ) ) {
		return;
	}

	delete_option( '__PREFIX___settings' );
	delete_option( '__PREFIX___db_version' );
	wp_clear_scheduled_hook( '__PREFIX___daily' );

	$wpdb->query( $wpdb->prepare( 'DROP TABLE IF EXISTS %i', $wpdb->prefix . '__PREFIX___items' ) ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery, WordPress.DB.PreparedSQL.InterpolatedNotPrepared

	$wpdb->query( // phpcs:ignore WordPress.DB.DirectDatabaseQuery
		$wpdb->prepare(
			"DELETE FROM {$wpdb->options} WHERE option_name LIKE %s OR option_name LIKE %s",
			$wpdb->esc_like( '_transient___PREFIX___' ) . '%',
			$wpdb->esc_like( '_transient_timeout___PREFIX___' ) . '%'
		)
	);
}

if ( is_multisite() ) {
	$__PREFIX___site_ids = get_sites(
		array(
			'fields' => 'ids',
			'number' => 0,
		)
	);
	foreach ( $__PREFIX___site_ids as $__PREFIX___site_id ) {
		switch_to_blog( $__PREFIX___site_id );
		__PREFIX___uninstall_site();
		restore_current_blog();
	}
} else {
	__PREFIX___uninstall_site();
}
