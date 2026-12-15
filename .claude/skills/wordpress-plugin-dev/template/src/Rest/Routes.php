<?php
/**
 * REST API routes. Example: a public submission endpoint with nonce, validation and rate limit,
 * and an admin-only list endpoint.
 *
 * @package __NAMESPACE__
 */

namespace __NAMESPACE__\Rest;

use __NAMESPACE__\Support\Options;
use __NAMESPACE__\Support\RateLimiter;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;

defined( 'ABSPATH' ) || exit;

/**
 * Registers routes under /wp-json/__PLUGIN_SLUG__/v1.
 */
final class Routes {

	const NS = '__PLUGIN_SLUG__/v1';

	/**
	 * Hook into WordPress.
	 */
	public function register(): void {
		add_action( 'rest_api_init', array( $this, 'routes' ) );
	}

	/**
	 * Register routes.
	 */
	public function routes(): void {
		register_rest_route(
			self::NS,
			'/items',
			array(
				array(
					'methods'             => 'POST',
					'callback'            => array( $this, 'create' ),
					'permission_callback' => array( $this, 'can_submit' ),
					'args'                => array(
						'name'    => array(
							'type'              => 'string',
							'required'          => true,
							'sanitize_callback' => 'sanitize_text_field',
							'validate_callback' => static function ( $value ) {
								return is_string( $value ) && '' !== trim( $value ) && strlen( $value ) <= 120;
							},
						),
						'email'   => array(
							'type'              => 'string',
							'required'          => true,
							'format'            => 'email',
							'sanitize_callback' => 'sanitize_email',
						),
						'website' => array( // Honeypot: must stay empty.
							'type'              => 'string',
							'required'          => false,
							'sanitize_callback' => 'sanitize_text_field',
						),
					),
				),
				array(
					'methods'             => 'GET',
					'callback'            => array( $this, 'index' ),
					'permission_callback' => static function () {
						return current_user_can( 'manage_options' );
					},
					'args'                => array(
						'per_page' => array(
							'type'    => 'integer',
							'default' => 20,
							'minimum' => 1,
							'maximum' => 100,
						),
					),
				),
			)
		);
	}

	/**
	 * Public submissions need a valid REST nonce (sent as X-WP-Nonce) from a page we rendered.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return true|WP_Error
	 */
	public function can_submit( WP_REST_Request $request ) {
		$nonce = $request->get_header( 'X-WP-Nonce' );
		if ( ! $nonce || ! wp_verify_nonce( $nonce, 'wp_rest' ) ) {
			return new WP_Error( '__PREFIX___forbidden', __( 'Invalid or expired form. Reload the page and try again.', '__PLUGIN_SLUG__' ), array( 'status' => 403 ) );
		}
		return true;
	}

	/**
	 * Create an item.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function create( WP_REST_Request $request ) {
		if ( RateLimiter::hit( 'item_create', (int) Options::get( 'rate_limit_hour', 5 ), HOUR_IN_SECONDS ) ) {
			return new WP_Error( '__PREFIX___rate_limited', __( 'Too many submissions. Try again in an hour.', '__PLUGIN_SLUG__' ), array( 'status' => 429 ) );
		}

		if ( '' !== (string) $request->get_param( 'website' ) ) {
			// Honeypot filled: pretend success, store nothing.
			return new WP_REST_Response( array( 'ok' => true ), 201 );
		}

		global $wpdb;
		$inserted = $wpdb->insert( // phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery -- custom table write.
			$wpdb->prefix . '__PREFIX___items',
			array(
				'user_id'    => get_current_user_id(),
				'data'       => wp_json_encode(
					array(
						'name'  => $request->get_param( 'name' ),
						'email' => $request->get_param( 'email' ),
					)
				),
				'created_at' => current_time( 'mysql', true ),
			),
			array( '%d', '%s', '%s' )
		);

		if ( false === $inserted ) {
			return new WP_Error( '__PREFIX___db_error', __( 'Could not save. Please try again.', '__PLUGIN_SLUG__' ), array( 'status' => 500 ) );
		}

		/**
		 * Fires after an item is created. Integrations (CRM, email, Pro features) hook in here.
		 *
		 * @param int   $id   Item ID.
		 * @param array $data Item data.
		 */
		do_action( '__PREFIX___item_created', (int) $wpdb->insert_id, $request->get_params() );

		return new WP_REST_Response(
			array(
				'ok' => true,
				'id' => (int) $wpdb->insert_id,
			),
			201
		);
	}

	/**
	 * List latest items (admins only).
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	public function index( WP_REST_Request $request ): WP_REST_Response {
		global $wpdb;
		$rows = $wpdb->get_results( // phpcs:ignore WordPress.DB.DirectDatabaseQuery -- custom table read, admin only.
			$wpdb->prepare(
				'SELECT id, data, created_at FROM %i ORDER BY id DESC LIMIT %d',
				$wpdb->prefix . '__PREFIX___items',
				(int) $request->get_param( 'per_page' )
			),
			ARRAY_A
		);
		return new WP_REST_Response( $rows ? $rows : array(), 200 );
	}
}
