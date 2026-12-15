<?php
/**
 * Typed access to the plugin settings option.
 *
 * @package __NAMESPACE__
 */

namespace __NAMESPACE__\Support;

defined( 'ABSPATH' ) || exit;

/**
 * Settings stored as one array option, autoload off.
 */
final class Options {

	const KEY = '__PREFIX___settings';

	/**
	 * Default settings.
	 *
	 * @return array<string, mixed>
	 */
	public static function defaults(): array {
		return array(
			'enabled'         => true,
			'notify_email'    => '',
			'keep_data'       => false,
			'rate_limit_hour' => 5,
		);
	}

	/**
	 * All settings merged with defaults.
	 *
	 * @return array<string, mixed>
	 */
	public static function all(): array {
		$saved = get_option( self::KEY, array() );
		return wp_parse_args( is_array( $saved ) ? $saved : array(), self::defaults() );
	}

	/**
	 * One setting.
	 *
	 * @param string $key     Setting key.
	 * @param mixed  $fallback Fallback.
	 * @return mixed
	 */
	public static function get( string $key, $fallback = null ) {
		$all = self::all();
		return array_key_exists( $key, $all ) ? $all[ $key ] : $fallback;
	}

	/**
	 * Sanitize the whole settings array (register_setting sanitize_callback).
	 *
	 * @param mixed $input Raw input.
	 * @return array<string, mixed>
	 */
	public static function sanitize( $input ): array {
		$input = is_array( $input ) ? $input : array();
		return array(
			'enabled'         => ! empty( $input['enabled'] ),
			'notify_email'    => isset( $input['notify_email'] ) ? sanitize_email( $input['notify_email'] ) : '',
			'keep_data'       => ! empty( $input['keep_data'] ),
			'rate_limit_hour' => isset( $input['rate_limit_hour'] ) ? max( 1, min( 100, absint( $input['rate_limit_hour'] ) ) ) : 5,
		);
	}
}
