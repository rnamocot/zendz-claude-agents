<?php
/**
 * Simple fixed-window rate limiter backed by transients (object cache when available).
 *
 * @package __NAMESPACE__
 */

namespace __NAMESPACE__\Support;

defined( 'ABSPATH' ) || exit;

/**
 * Rate limiter keyed by bucket + client IP (or user ID when logged in).
 */
final class RateLimiter {

	/**
	 * Record a hit and report whether the limit is exceeded.
	 *
	 * @param string $bucket Name of the action, for example "lead_submit".
	 * @param int    $limit  Allowed hits per window.
	 * @param int    $window Window length in seconds.
	 * @return bool True when the caller must be blocked.
	 */
	public static function hit( string $bucket, int $limit, int $window ): bool {
		$key  = '__PREFIX___rl_' . md5( $bucket . '|' . self::client_key() );
		$hits = (int) get_transient( $key );

		if ( $hits >= $limit ) {
			return true;
		}

		set_transient( $key, $hits + 1, $window );
		return false;
	}

	/**
	 * Identify the client. Uses REMOTE_ADDR only; proxies must be handled by the server config.
	 */
	private static function client_key(): string {
		$user_id = get_current_user_id();
		if ( $user_id ) {
			return 'u' . $user_id;
		}
		$ip = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : 'unknown';
		return 'ip' . $ip;
	}
}
