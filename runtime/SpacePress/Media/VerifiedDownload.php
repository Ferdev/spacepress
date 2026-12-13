<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\HttpError;

/** Verify the whole object before sending a cacheable response, without keeping it in memory. */
final class VerifiedDownload {

	public const MAX_BYTES = 256 * 1024 * 1024;

	/** @param callable(callable(string): void): void $produce Streams the object into the supplied writer. */
	public static function open( int $size, string $sha256, callable $produce ): \Closure {
		if ( $size < 0 || $size > self::MAX_BYTES || ! preg_match( '/\A[a-f0-9]{64}\z/', $sha256 ) ) {
			throw self::unavailable();
		}
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A full temp volume must fail before headers, without a PHP warning in the response.
		$file = @tmpfile();
		if ( false === $file ) {
			throw self::unavailable();
		}
		try {
			$count = 0;
			$hash  = hash_init( 'sha256' );
			$produce(
				static function ( string $chunk ) use ( $file, $hash, $size, &$count ): void {
					$length = strlen( $chunk );
					$count += $length;
					// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Turn short writes and disk errors into the same safe error.
					if ( $count > $size || @fwrite( $file, $chunk ) !== $length ) {
						throw self::unavailable();
					}
					hash_update( $hash, $chunk );
				}
			);
			if ( $count !== $size || hash_final( $hash ) !== $sha256 || ! fflush( $file ) || ! rewind( $file ) ) {
				throw self::unavailable();
			}
		} catch ( \Throwable ) {
			fclose( $file );
			// Provider exceptions can contain signed URLs. Never chain them into the response.
			throw self::unavailable();
		}

		return self::stream( $file );
	}

	/** @param resource $file Open, rewound file. The response owns the descriptor. */
	public static function stream( $file ): \Closure {
		return static function () use ( $file ): void {
			try {
				// fpassthru() can hand an output buffer the entire mapped file in one write.
				while ( ! feof( $file ) ) {
					$chunk = fread( $file, 65536 );
					if ( false === $chunk || '' === $chunk ) {
						break;
					}
					echo $chunk;
				}
			} finally {
				fclose( $file );
			}
		};
	}

	public static function unavailable(): HttpError {
		return new HttpError( 502, 'download_unavailable', 'The download is unavailable.' );
	}
}
