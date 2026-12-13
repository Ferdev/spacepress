<?php

declare(strict_types=1);

namespace SpacePress;

spl_autoload_register(
	static function ( string $class ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP parameter name.
		if ( str_starts_with( $class, 'SpacePress\\Vendor\\' ) || str_starts_with( $class, 'SpacePress_Vendor_' ) ) {
			static $vendor = null;
			$vendor      ??= require __DIR__ . '/vendor-prefixed/autoload.php';
			$vendor->loadClass( $class );

			return;
		}
		if ( str_starts_with( $class, 'SpacePress\\' ) ) {
			$file = __DIR__ . '/' . str_replace( '\\', '/', substr( $class, strlen( 'SpacePress\\' ) ) ) . '.php';
			if ( is_file( $file ) ) {
				require $file;
			}
		}
	}
);

if ( ! function_exists( __NAMESPACE__ . '\\db' ) ) {
	/** Returns the active SpacePress database instance (autoloads Db.php on first use). */
	function db(): Db {
		return Db::instance();
	}
}

Features::register();
