<?php

declare(strict_types=1);

use SpacePress\HttpError;
use SpacePress\Wp\Connection;
use SpacePress\Wp\InstallMarker;
use SpacePress\Wp\Plugin;

$plugin = Plugin::instance() ?? throw new RuntimeException( 'No app loaded' );
$db     = $plugin->connection();
$wpdb   = $db->wpdb();
// The engine guard covers the app's tables, not every unrelated table with the site's prefix.
// Use a dedicated test row in the installed lease table, whose keys also fit MyISAM.
$table                = $db->prefix() . 'sp__locks';
$condition            = static function ( bool $ok, string $problem ): void {
	if ( ! $ok ) {
		throw new RuntimeException( $problem );
	}
};
$checks               = 0;
Connection::$observer = static function ( string $sql ) use ( &$checks ): void {
	if ( str_contains( $sql, 'information_schema.TABLES' ) ) {
		++$checks;
	}
};
$select               = "SELECT expires_at FROM `$table` WHERE name = 'engine_drift_probe'";
$read                 = static fn (): int => (int) $db->run( $select )[0]['expires_at'];
$write                = static fn ( int $value ): array => $db->run( "UPDATE `$table` SET expires_at = ? WHERE name = 'engine_drift_probe'", array( $value ) );
$wp_write             = static fn (): int|false => $wpdb->query( $wpdb->prepare( "UPDATE %i SET expires_at = 3 WHERE name = 'engine_drift_probe'", $table ) );
try {
	$condition( InstallMarker::current(), 'Expected an active install marker' );
	$db->run( "INSERT INTO `$table` (name, owner, acquired_at, expires_at) VALUES ('engine_drift_probe', 'probe', 0, 0)" );
	$db->transaction(
		static function () use ( $db, $write ): void {
			$write( 1 );
			$db->transaction( static fn () => $write( 2 ) );
		}
	);
	$condition( 1 === $checks && $read() === 2, 'Expected one check across nested writes' );
	$db->run( "ALTER TABLE `$table` ENGINE=MyISAM" );
	try {
		$condition( $db->transaction( $read ) === 2 && $db->reading( $read ) === 2 && 1 === $checks, 'Reads queried the storage engine' );
		$refuse = static function ( callable $write ) use ( $condition, $db, $read ): void {
			try {
				$write();
				throw new RuntimeException( 'A MyISAM write was allowed' );
			} catch ( HttpError $e ) {
				$condition( 503 === $e->status && 'unavailable' === $e->errorCode, 'Unexpected storage refusal' );
			}
			$condition( ! $db->inTransaction() && $read() === 2, 'The refused transaction left changes or stayed open' );
		};
		$refuse( static fn () => $db->transaction( static fn () => $write( 3 ) ) );
		$refuse( static fn () => $db->reading( static fn () => $write( 3 ) ) );
		$refuse( static fn () => $db->transaction( $wp_write ) );
		$refuse( static fn () => $db->reading( $wp_write ) );
		$refuse( static fn () => $db->reading( static fn () => $db->beforeCommit( $wp_write ) ) );
		$refuse( static fn () => $db->reading( static fn () => $db->run( "$select FOR UPDATE" ) ) );
		$condition( 7 === $checks, 'Expected a fresh check for every refused transaction' );
	} finally {
		$db->run( "ALTER TABLE `$table` ENGINE=InnoDB" );
	}
	$db->reading( $wp_write );
	$condition( 8 === $checks && $read() === 3, 'Restoring InnoDB did not restore writes on the same connection' );
	$condition( InstallMarker::current(), 'The engine check invalidated the install marker' );
} finally {
	Connection::$observer = null;
	$db->run( "DELETE FROM `$table` WHERE name = 'engine_drift_probe'" );
}
