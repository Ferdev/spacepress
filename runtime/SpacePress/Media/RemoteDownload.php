<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\Fetch;

/** Download an app-configured HTTPS object. No client headers, credentials or automatic redirects. */
final class RemoteDownload {

	public static function open( string $url, int $size, string $sha256 ): \Closure {
		return VerifiedDownload::open(
			$size,
			$sha256,
			static function ( callable $write ) use ( $url ): void {
				self::fetch( $url, $write );
			}
		);
	}

	private static function fetch( string $url, callable $write ): void {
		$deadline = microtime( true ) + Fetch::JOB_TIMEOUT;
		for ( $hop = 0; $hop <= Fetch::MAX_REDIRECTS; ++$hop ) {
			[$host, $port, $address] = Fetch::target( $url );
			$remaining               = $deadline - microtime( true );
			if ( $remaining <= 0 ) {
				break;
			}
			$curl     = Fetch::pinned_curl( $url, $host, $port, $address, $remaining );
			$location = null;
			$options  = array(
				CURLOPT_HEADERFUNCTION => static function ( $handle, string $line ) use ( &$location ): int {
					if ( str_starts_with( $line, 'HTTP/' ) ) {
						$location = null;
					} elseif ( 0 === strncasecmp( $line, 'Location:', 9 ) ) {
						$location = trim( substr( $line, 9 ) );
					}
					return strlen( $line );
				},
				CURLOPT_WRITEFUNCTION  => static function ( $handle, string $chunk ) use ( $write ): int {
					if ( 200 !== curl_getinfo( $handle, CURLINFO_RESPONSE_CODE ) ) {
						// Abort even a large redirect body without adding it to the object.
						return 0;
					}
					$write( $chunk );
					return strlen( $chunk );
				},
			);
			if ( ! curl_setopt_array( $curl, $options ) ) {
				break;
			}
			$ok     = curl_exec( $curl );
			$status = curl_getinfo( $curl, CURLINFO_RESPONSE_CODE );
			if ( ! Fetch::same_address( (string) curl_getinfo( $curl, CURLINFO_PRIMARY_IP ), $address ) ) {
				break;
			}
			if ( true === $ok && 200 === $status ) {
				return;
			}
			if ( ! in_array( $status, array( 301, 302, 303, 307, 308 ), true ) || null === $location || '' === $location ) {
				break;
			}
			$url = Fetch::resolveUrl( $url, $location );
		}
		throw VerifiedDownload::unavailable();
	}
}
