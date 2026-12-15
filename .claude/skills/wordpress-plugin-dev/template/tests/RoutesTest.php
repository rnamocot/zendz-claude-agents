<?php
/**
 * REST route tests: permissions, validation, rate limit.
 *
 * @package __NAMESPACE__
 */

use __NAMESPACE__\Plugin;
use __NAMESPACE__\Support\Options;

/**
 * Tests for /__PLUGIN_SLUG__/v1/items.
 */
class RoutesTest extends WP_UnitTestCase {

	/**
	 * Create tables and reset settings before each test.
	 */
	public function set_up(): void {
		parent::set_up();
		Plugin::activate();
		update_option( Options::KEY, Options::defaults(), false );
		do_action( 'rest_api_init' );
	}

	/**
	 * Build a POST request with a valid REST nonce.
	 *
	 * @param array $params Body params.
	 */
	private function post( array $params ): WP_REST_Response {
		$request = new WP_REST_Request( 'POST', '/__PLUGIN_SLUG__/v1/items' );
		$request->set_header( 'X-WP-Nonce', wp_create_nonce( 'wp_rest' ) );
		$request->set_body_params( $params );
		return rest_do_request( $request );
	}

	public function test_guest_cannot_list_items(): void {
		wp_set_current_user( 0 );
		$response = rest_do_request( new WP_REST_Request( 'GET', '/__PLUGIN_SLUG__/v1/items' ) );
		$this->assertSame( 401, $response->get_status() );
	}

	public function test_subscriber_cannot_list_items(): void {
		wp_set_current_user( self::factory()->user->create( array( 'role' => 'subscriber' ) ) );
		$response = rest_do_request( new WP_REST_Request( 'GET', '/__PLUGIN_SLUG__/v1/items' ) );
		$this->assertSame( 403, $response->get_status() );
	}

	public function test_submit_without_nonce_is_rejected(): void {
		$request = new WP_REST_Request( 'POST', '/__PLUGIN_SLUG__/v1/items' );
		$request->set_body_params( array( 'name' => 'Ana', 'email' => 'ana@example.com' ) );
		$this->assertSame( 403, rest_do_request( $request )->get_status() );
	}

	public function test_invalid_email_is_rejected(): void {
		$this->assertSame( 400, $this->post( array( 'name' => 'Ana', 'email' => 'not-an-email' ) )->get_status() );
	}

	public function test_valid_submission_is_created(): void {
		$this->assertSame( 201, $this->post( array( 'name' => 'Ana', 'email' => 'ana@example.com' ) )->get_status() );
	}

	public function test_rate_limit_returns_429(): void {
		update_option( Options::KEY, array_merge( Options::defaults(), array( 'rate_limit_hour' => 2 ) ), false );
		$this->post( array( 'name' => 'A', 'email' => 'a@example.com' ) );
		$this->post( array( 'name' => 'B', 'email' => 'b@example.com' ) );
		$this->assertSame( 429, $this->post( array( 'name' => 'C', 'email' => 'c@example.com' ) )->get_status() );
	}
}
