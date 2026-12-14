<?php

declare(strict_types=1);

namespace SpacePress\Media;

/**
 * An optional digest index inside one private bucket. Each file keeps its own
 * path. Neither reads nor restores depend on the index or on hardlink support.
 * Retirement retains both links for revision restores. A future hard purge
 * must also reclaim index links left without any file paths.
 */
final class LocalBlobs {

	/**
	 * Consume a validated temporary upload into a new private path. The path is
	 * invisible until its row commits. Publish the index link only after that
	 * commit, so rollback can always remove just the caller's own file.
	 */
	public static function store( string $source, string $dest, int $size, string $sha256 ): ?\Closure {
		$bucket = dirname( $dest );
		if ( is_link( $source ) || is_link( $bucket ) || is_link( dirname( $bucket ) ) || ! preg_match( '/\A[a-f0-9]{64}\z/', $sha256 ) ) {
			throw new \RuntimeException( 'Invalid private file path' );
		}
		$index = $bucket . '/.blobs/' . substr( $sha256, 0, 2 ) . '/' . $sha256;
		$links = function_exists( 'link' ) && ! is_link( $bucket . '/.blobs' ) && ! is_link( dirname( $index ) );
		// Pin the candidate first, then verify the exact bytes that this row will use.
		if ( $links && is_file( $index ) && ! is_link( $index ) && self::link( $index, $dest ) ) {
			if ( self::intact( $dest, $size, $sha256 ) ) {
				@unlink( $source );
				return null;
			}
			// Evict only the damaged index link. The verified upload repopulates it after commit.
			self::evict_corrupt( $dest, $index, $sha256 );
			@unlink( $dest );
		}

		// A PHP upload on the same filesystem already has its own verified inode.
		// A caller-provided temporary file may still have writable aliases.
		$linked = $links && is_uploaded_file( $source ) && 1 === ( stat( $source )['nlink'] ?? null ) && self::link( $source, $dest );
		if ( ! $linked ) {
			self::copy( $source, $dest, $size, $sha256 );
		}
		if ( ( '/' === DIRECTORY_SEPARATOR && ! chmod( $dest, 0400 ) ) || ! @unlink( $source ) ) {
			@unlink( $dest );
			throw new \RuntimeException( 'Cannot seal private file' );
		}
		if ( ! $links ) {
			return null;
		}

		return static function () use ( $dest, $index ): void {
			// Concurrent first writers can each keep their own valid copy. link()
			// publishes exactly one complete entry and never clobbers a winner.
			$dir = dirname( $index );
			if ( is_link( dirname( $dir ) ) || is_link( $dir ) ) {
				return;
			}
			if ( ! is_dir( $dir ) && ! @mkdir( $dir, 0700, true ) && ! is_dir( $dir ) ) {
				return;
			}
			self::link( $dest, $index );
		};
	}

	/** Serialize recovery on the pinned inode. A concurrent replacement must survive. */
	private static function evict_corrupt( string $path, string $index, string $sha256 ): void {
		$file = @fopen( $path, 'rb' );
		if ( false === $file ) {
			return;
		}
		try {
			if ( ! flock( $file, LOCK_EX | LOCK_NB ) ) {
				return;
			}
			$pinned = fstat( $file );
			clearstatcache( true, $index );
			$current = @lstat( $index );
			if ( ! $pinned || ! $current || $pinned['dev'] !== $current['dev'] || $pinned['ino'] !== $current['ino'] ) {
				return;
			}
			// A read failure alone does not establish corruption.
			$hash   = hash_init( 'sha256' );
			$read   = hash_update_stream( $hash, $file );
			$digest = hash_final( $hash );
			if ( $read === $pinned['size'] && $sha256 !== $digest ) {
				@unlink( $index );
			}
		} finally {
			fclose( $file );
		}
	}

	private static function link( string $source, string $dest ): bool {
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Existing destinations and unsupported filesystems are ordinary misses.
		return @link( $source, $dest );
	}

	/** Cross-device uploads and hosts without hardlinks use an exclusive, verified copy. */
	private static function copy( string $source, string $dest, int $size, string $sha256 ): void {
		$out = @fopen( $dest, 'xb' );
		if ( false === $out ) {
			throw new \RuntimeException( 'Cannot create private file' );
		}
		$verified = false;
		try {
			$in       = @fopen( $source, 'rb' );
			$verified = false !== $in && stream_copy_to_stream( $in, $out, $size + 1 ) === $size
				&& fflush( $out ) && self::intact( $dest, $size, $sha256 );
			if ( ! $verified ) {
				throw new \RuntimeException( 'Cannot verify the uploaded file' );
			}
		} finally {
			if ( is_resource( $in ?? null ) ) {
				fclose( $in );
			}
			fclose( $out );
			if ( ! $verified ) {
				@unlink( $dest );
			}
		}
	}

	public static function intact( string $path, int $size, ?string $sha256 ): bool {
		clearstatcache( true, $path );
		return ! is_link( $path ) && is_file( $path ) && is_readable( $path ) && filesize( $path ) === $size
			&& ( null === $sha256 || hash_file( 'sha256', $path ) === $sha256 );
	}
}
