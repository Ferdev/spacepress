<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\FieldAccess;
use SpacePress\HttpError;

/**
 * Bind a block to a text field on the post currently being edited. The binding
 * stores only the key. Core's entity save still owns authorization and revisions.
 */
final class FieldBindings {

	public static function register(): void {
		register_block_bindings_source(
			'spacepress/field',
			array(
				'label'              => __( 'Collection fields', 'spacepress' ),
				'uses_context'       => array( 'postType', 'postId', 'query', 'queryId' ),
				'get_value_callback' => array( self::class, 'value' ),
			)
		);
		add_action( 'enqueue_block_editor_assets', array( self::class, 'enqueue' ) );
	}

	/** Editor assets are shared across documents. Send schema only, with no row values. */
	public static function enqueue(): void {
		$viewer = CoreAccess::viewer();
		if ( null === $viewer ) {
			return;
		}
		$fields = array();
		foreach ( Plugin::instance()?->schema->collections() ?? array() as $name => $spec ) {
			$type = $spec['wp']['postType'] ?? null;
			if ( null === $type || ! ( $spec['editor'] ?? true ) || null !== CoreAccess::readDenial( (string) $name, $viewer ) ) {
				continue;
			}
			foreach ( PostMeta::fields( $spec ) as $key => $def ) {
				if ( 'text' !== $def['type'] || FieldAccess::mayHide( $def, $viewer ) ) {
					continue;
				}
				$fields[ $type ][ $key ] = array(
					'label'    => $def['ui']['label'] ?? $key,
					'writable' => ! isset( $def['onUpdate'] ) && ! FieldAccess::unwritable( 'update', $def, $viewer ),
				);
			}
		}
		if ( ! $fields ) {
			return;
		}
		wp_enqueue_script( 'spacepress-field-bindings', plugins_url( 'sp/Content/client/bindings.js', Runtime::file() ), array( 'wp-block-editor', 'wp-blocks', 'wp-core-data', 'wp-editor', 'wp-hooks', 'wp-rich-text' ), null, true );
		wp_add_inline_script( 'spacepress-field-bindings', 'window.spFieldBindings = ' . wp_json_encode( $fields, JSON_HEX_TAG ) . ';', 'before' );
	}

	/** Never accept a collection or record ID from user-authored block attributes. */
	public static function value( array $args, \WP_Block $block, string $attribute ): ?string {
		$context = $block->context;
		$type    = $context['postType'] ?? null;
		$id      = $context['postId'] ?? null;
		$key     = $args['key'] ?? null;
		if ( isset( $context['query'] ) || isset( $context['queryId'] ) || ! is_string( $type ) || ! is_string( $key ) || ! is_numeric( $id ) || $id <= 0 ) {
			return null;
		}
		$plugin     = Plugin::instance();
		$collection = CoreAccess::collection( $type );
		$viewer     = CoreAccess::viewer();
		if ( null === $plugin || null === $collection || null === $viewer ) {
			return null;
		}
		$spec = $plugin->schema->collection( $collection );
		$def  = PostMeta::fields( $spec )[ $key ] ?? null;
		if ( 'text' !== ( $def['type'] ?? null ) || FieldAccess::mayHide( $def, $viewer ) ) {
			return null;
		}
		$post = get_post( (int) $id );
		if ( ! $post || $type !== $post->post_type || post_password_required( $post ) || ( ! is_post_publicly_viewable( $post ) && ! current_user_can( 'read_post', $post->ID ) ) ) {
			return null;
		}

		// The same read as the app, including row filters, field access and cache dependencies.
		try {
			$row = $plugin->db()->findFirst( $collection, array( 'where' => array( $spec['primaryKey'] => $post->ID ) ), $viewer );
		} catch ( HttpError ) {
			return null;
		}
		if ( ! is_string( $row[ $key ] ?? null ) ) {
			return null;
		}
		$value = $row[ $key ];
		return match ( $attribute ) {
			'content', 'caption', 'text' => esc_html( $value ),
			'alt', 'title', 'rel', 'linkTarget' => $value,
			'url' => esc_url_raw( $value ),
			default => null,
		};
	}
}
