<?php
/**
 * Settings page using the Settings API.
 *
 * @package __NAMESPACE__
 */

namespace __NAMESPACE__\Admin;

use __NAMESPACE__\Support\Options;

defined( 'ABSPATH' ) || exit;

/**
 * Registers the settings page and fields.
 */
final class Settings {

	const PAGE = '__PLUGIN_SLUG__';

	/**
	 * Hook into WordPress.
	 */
	public function register(): void {
		add_action( 'admin_menu', array( $this, 'menu' ) );
		add_action( 'admin_init', array( $this, 'settings' ) );
		add_filter( 'plugin_action_links_' . plugin_basename( __PREFIX_UPPER___FILE ), array( $this, 'action_links' ) );
	}

	/**
	 * Add the settings page under Settings.
	 */
	public function menu(): void {
		add_options_page(
			__( '__PLUGIN_NAME__', '__PLUGIN_SLUG__' ),
			__( '__PLUGIN_NAME__', '__PLUGIN_SLUG__' ),
			'manage_options',
			self::PAGE,
			array( $this, 'render' )
		);
	}

	/**
	 * Register the option, section and fields.
	 */
	public function settings(): void {
		register_setting(
			self::PAGE,
			Options::KEY,
			array(
				'type'              => 'object',
				'sanitize_callback' => array( Options::class, 'sanitize' ),
				'default'           => Options::defaults(),
			)
		);

		add_settings_section( 'general', __( 'General', '__PLUGIN_SLUG__' ), '__return_null', self::PAGE );

		add_settings_field(
			'notify_email',
			__( 'Notification email', '__PLUGIN_SLUG__' ),
			array( $this, 'field_email' ),
			self::PAGE,
			'general',
			array( 'label_for' => '__PREFIX___notify_email' )
		);

		add_settings_field(
			'keep_data',
			__( 'Keep data on uninstall', '__PLUGIN_SLUG__' ),
			array( $this, 'field_keep_data' ),
			self::PAGE,
			'general',
			array( 'label_for' => '__PREFIX___keep_data' )
		);
	}

	/**
	 * Email field.
	 */
	public function field_email(): void {
		printf(
			'<input type="email" id="__PREFIX___notify_email" name="%1$s[notify_email]" value="%2$s" class="regular-text" />',
			esc_attr( Options::KEY ),
			esc_attr( (string) Options::get( 'notify_email', '' ) )
		);
	}

	/**
	 * Keep data checkbox.
	 */
	public function field_keep_data(): void {
		printf(
			'<input type="checkbox" id="__PREFIX___keep_data" name="%1$s[keep_data]" value="1" %2$s /> <span class="description">%3$s</span>',
			esc_attr( Options::KEY ),
			checked( (bool) Options::get( 'keep_data', false ), true, false ),
			esc_html__( 'Leave settings and records in the database when the plugin is deleted.', '__PLUGIN_SLUG__' )
		);
	}

	/**
	 * Render the page.
	 */
	public function render(): void {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		echo '<div class="wrap"><h1>' . esc_html( get_admin_page_title() ) . '</h1><form action="options.php" method="post">';
		settings_fields( self::PAGE );
		do_settings_sections( self::PAGE );
		submit_button();
		echo '</form></div>';
	}

	/**
	 * "Settings" link on the Plugins screen.
	 *
	 * @param array<int|string, string> $links Existing links.
	 * @return array<int|string, string>
	 */
	public function action_links( array $links ): array {
		$url = admin_url( 'options-general.php?page=' . self::PAGE );
		array_unshift( $links, '<a href="' . esc_url( $url ) . '">' . esc_html__( 'Settings', '__PLUGIN_SLUG__' ) . '</a>' );
		return $links;
	}
}
