<?php

declare(strict_types=1);

// php tests/php/releases_test.php <wp-content built from examples/releases>
require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

putenv( 'SP_WP_THEMES=1' );
$wp   = wpSite(
	'releases',
	array(
		'wpContent' => $argv[1],
		'server'    => true,
		// Keep every remote origin offline, including any accidental fetch during publication.
		'muPlugins' => array( 'offline' => "<?php add_filter( 'sp_fetch_resolve', static fn () => array() );" ),
	)
);
$home = $wp->url();
$get  = static function ( string $url, string $cohort = '' ) use ( $home ): array {
	if ( ! str_starts_with( $url, "$home/" ) ) {
		throw new RuntimeException( 'Expected a URL on the local WordPress site.' );
	}
	$headers = array();
	$curl    = curl_init( $url );
	curl_setopt_array(
		$curl,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_HTTPHEADER     => $cohort ? array( "X-Release-Cohort: $cohort" ) : array(),
			CURLOPT_TIMEOUT        => 30,
			CURLOPT_HEADERFUNCTION => static function ( $handle, string $line ) use ( &$headers ): int {
				if ( str_contains( $line, ':' ) ) {
					[$name, $value]               = explode( ':', $line, 2 );
					$headers[ strtolower( $name ) ] = trim( $value );
				}
				return strlen( $line );
			},
		)
	);
	$body = curl_exec( $curl );
	return array( curl_getinfo( $curl, CURLINFO_RESPONSE_CODE ), $body, $headers );
};

$bytes  = "Hello from a release.\n";
$digest = hash( 'sha256', $bytes );
$tmp    = "$wp->dir/hello.txt";
file_put_contents( $tmp, $bytes );
[$status, $file] = $wp->call(
	'POST',
	'/files/releaseFiles',
	as: 'admin',
	files: array(
		'file' => array(
			'tmp_name' => $tmp,
			'name'     => 'hello.txt',
			'error'    => UPLOAD_ERR_OK,
		),
	)
);
eq( 'Files records the uploaded artifact digest', array( $status, $file['sha256'] ?? null ), array( 201, $digest ) );

$asset   = array(
	'role'      => 'installer',
	'mediaType' => 'text/plain',
	'size'      => strlen( $bytes ),
	'sha256'    => $digest,
);
$link    = 'https://downloads.example.test/direct.txt';
$proxy   = 'https://origin.example.test/private.txt';
$release = array(
	'product'   => 'spacefast-cli',
	'releaseId' => 'r1',
	'version'   => '1.0',
	'artifacts' => array(
		$asset + array(
			'name'   => 'hello.txt',
			'mode'   => 'file',
			'fileId' => $file['id'],
		),
		$asset + array(
			'name'     => 'direct.txt',
			'platform' => array( 'os' => 'linux', 'architecture' => 'amd64' ),
			'mode' => 'link',
			'url'  => $link,
		),
		$asset + array(
			'name' => 'mirror.txt',
			'mode' => 'proxy',
			'url'  => $proxy,
		),
	),
);
$channel = array(
	'product'   => 'spacefast-cli',
	'channel'   => 'stable',
	'releaseId' => 'r1',
);
$publish = '/actions/publishRelease';
$promote = '/actions/promoteRelease';
foreach ( array(
	$publish => $release,
	$promote => $channel,
) as $action => $input ) {
	eq( "$action requires authentication", $wp->call( 'POST', $action, $input )[0], 401 );
	eq( "$action requires an administrator", $wp->call( 'POST', $action, $input, 'editor' )[0], 403 );
}
$bad                           = $release;
$bad['artifacts'][0]['sha256'] = hash( 'sha256', 'different bytes' );
[$status, $problem]            = $wp->call( 'POST', $publish, $bad, 'admin' );
eq( 'a digest mismatch rejects the release', array( $status, $problem['code'] ?? null ), array( 422, 'file_mismatch' ) );
eq( 'a rejected release cannot be promoted', $wp->call( 'POST', $promote, $channel, 'admin' )[0], 404 );

[$status, $published] = $wp->call( 'POST', $publish, $release, 'admin' );
check( 'an administrator can publish all delivery modes together', 200 === $status && 'r1' === $published['releaseId'], $published );
$changed            = $release;
$changed['version'] = '2.0';
[$status, $problem] = $wp->call( 'POST', $publish, $changed, 'admin' );
eq( 'an existing release ID cannot be overwritten', array( $status, $problem['code'] ?? null ), array( 409, 'release_exists' ) );
[$status, $promoted] = $wp->call( 'POST', $promote, $channel, 'admin' );
check( 'the stable channel can select the published release', 200 === $status && 'r1' === $promoted['releaseId'], $promoted );

// Collection access stays system-only, including for admins using generic CRUD.
// The public Files bucket holds uploaded bytes only. Remote URLs belong to the private release.
foreach ( array( '/releases', '/release_channels' ) as $path ) {
	eq( "anonymous clients cannot list $path", $wp->call( 'GET', $path )[0], 405 );
	eq( "admins cannot expose $path through generic CRUD", $wp->call( 'GET', $path, as: 'admin' )[0], 405 );
}
[$status, $record] = $wp->call( 'GET', '/files/releaseFiles/' . $file['id'] );
check( 'the public file exposes only its own metadata and grant', 200 === $status && 'hello.txt' === $record['filename'] && ! isset( $record['artifacts'] ) && ! str_contains( json_encode( $record ), 'origin.example.test' ), $status );
eq( 'release records cannot be read as files', $wp->call( 'GET', '/files/releases/1' )[0], 404 );

$base            = "$home/releases/spacefast-cli/versions/r1";
[$status, $body] = $get( "$home/releases/spacefast-cli/channels/stable.json" );
$pointer         = json_decode( $body, true );
eq( 'the public channel pins the original version', array( $status, $pointer['releaseId'] ?? null, $pointer['version'] ?? null, $pointer['url'] ?? null ), array( 200, 'r1', '1.0', "$base/release.json" ) );
[$status, $body] = $get( $pointer['url'] ?? "$base/release.json" );
eq( 'the channel digest covers the exact public response body', $pointer['digest'] ?? null, 'sha256:' . hash( 'sha256', $body ) );
$manifest        = json_decode( $body, true );
$assets          = array_column( $manifest['artifacts'] ?? array(), 'descriptor', 'name' );
eq( 'platform metadata survives publication', $manifest['artifacts'][1]['platforms'][0]['architecture'] ?? null, 'amd64' );
$downloads       = "$base/downloads/$digest";
eq(
	'the manifest identifies each delivery mode by its public URL',
	array( $status, array_map( static fn ( $a ) => $a['urls'], $assets ) ),
	array(
		200,
		array(
			'hello.txt'  => array( "$downloads/hello.txt" ),
			'direct.txt' => array( $link ),
			'mirror.txt' => array( "$downloads/mirror.txt" ),
		),
	)
);
check( 'neither signed storage grants nor private origins reach the manifest', ! str_contains( $body, 'origin.example.test' ) && ! str_contains( $body, 'fileId' ) && ! str_contains( $body, 'sig=' ) );
eq( 'the file descriptor carries the expected digest and size', array( $assets['hello.txt']['digest'] ?? null, $assets['hello.txt']['size'] ?? null ), array( "sha256:$digest", strlen( $bytes ) ) );

[$status, $body, $headers] = $get( $assets['hello.txt']['urls'][0] ?? "$downloads/hello.txt" );
eq( 'the public file returns the uploaded bytes as a download', array( $status, $body, $headers['content-disposition'] ?? null ), array( 200, $bytes, 'attachment; filename="hello.txt"' ) );
check( 'the verified attachment is cacheable by the CDN for a year', str_contains( $headers['cache-control'] ?? '', 's-maxage=31536000' ) && str_contains( $headers['cache-control'] ?? '', 'immutable' ), $headers );
[$status, $body] = $get( "$base/SHA256SUMS" );
eq( 'SHA256SUMS covers every artifact', array( $status, $body ), array( 200, "$digest  hello.txt\n$digest  direct.txt\n$digest  mirror.txt\n" ) );
[$status, $body, $headers] = $get( "$downloads/mirror.txt" );
check( 'an unavailable origin stays private and never becomes an immutable download', 502 === $status && ! str_contains( $body, 'origin.example.test' ) && ! str_contains( $headers['cache-control'] ?? '', 'immutable' ), array( $status, $headers ) );
[$status, $body] = $get( "$home/" );
check( 'the example picker receives the public downloads without the proxy origin', 200 === $status && str_contains( $body, 'hello.txt' ) && str_contains( $body, 'mirror.txt' ) && ! str_contains( $body, 'origin.example.test' ), $status );

// A release ID and a channel are scoped to one product. Moving a pointer leaves the old URL usable.
$other                    = $release;
$other['product']         = 'other';
$other['version']         = '9.0';
$other_channel            = $channel;
$other_channel['product'] = 'other';
eq( 'a different product can reuse the release ID', $wp->call( 'POST', $publish, $other, 'admin' )[0], 200 );
eq( 'that product can move its own stable channel', $wp->call( 'POST', $promote, $other_channel, 'admin' )[0], 200 );
$stable               = static function ( string $product ) use ( $get, $home ): array {
	[$status, $body] = $get( "$home/releases/$product/channels/stable.json" );
	$row             = json_decode( $body, true );
	return array( $status, $row['releaseId'] ?? null, $row['version'] ?? null );
};
$changed['releaseId'] = 'r2';
$next                 = $channel;
$next['releaseId']    = 'r2';
eq( 'a second release can be published', $wp->call( 'POST', $publish, $changed, 'admin' )[0], 200 );
eq( 'publishing leaves the active channel unchanged', $stable( 'spacefast-cli' ), array( 200, 'r1', '1.0' ) );
eq( 'promoting updates the existing channel', $wp->call( 'POST', $promote, $next, 'admin' )[0], 200 );
eq( 'the channel serves the new version', $stable( 'spacefast-cli' ), array( 200, 'r2', '2.0' ) );
eq( 'the previous version remains immutable', json_decode( $get( "$base/release.json" )[1], true ), $manifest );
eq( 'an administrator can roll the pointer back', $wp->call( 'POST', $promote, $channel, 'admin' )[0], 200 );
eq( 'rollback restores the old version', $stable( 'spacefast-cli' ), array( 200, 'r1', '1.0' ) );
eq( 'the other product still serves its own version', $stable( 'other' ), array( 200, 'r1', '9.0' ) );

[$status, $body] = $get( "$home/releases/spacefast-cli/index.json" );
$history         = json_decode( $body, true );
eq( 'history follows publication order after rollback', array( $status, array_column( $history['releases'] ?? array(), 'releaseId' ) ), array( 200, array( 'r2', 'r1' ) ) );
eq( 'an invalid history cursor is rejected', $get( "$home/releases/spacefast-cli/index.json?before=-1" )[0], 400 );
[$status, $body, $headers] = $get( "$home/releases/spacefast-cli/feed.json" );
$feed                      = json_decode( $body, true );
eq( 'the JSON Feed uses the published product and artifacts', array( $status, $feed['version'] ?? null, $feed['items'][1]['attachments'][2]['url'] ?? null ), array( 200, 'https://jsonfeed.org/version/1.1', "$downloads/mirror.txt" ) );
check( 'the feed hides private origins', ! str_contains( $body, 'origin.example.test' ) && str_starts_with( $headers['content-type'] ?? '', 'application/feed+json' ) );
eq( 'a different digest cannot select a published download', $get( "$base/downloads/" . str_repeat( 'a', 64 ) . '/hello.txt' )[0], 404 );
eq( 'a direct link has no proxy route', $get( "$downloads/direct.txt" )[0], 404 );

// Exercise a real Ed25519 publisher, the compiled handlers and an independent Node client.
$publisher = static function ( ?array $input = null, string $operation = 'verify' ): mixed {
	$process = proc_open(
		array( 'node', __DIR__ . '/../../examples/releases/test/publisher.mjs', $input ? $operation : 'generate' ),
		array( array( 'pipe', 'r' ), array( 'pipe', 'w' ), STDERR ),
		$pipes
	);
	fwrite( $pipes[0], json_encode( $input, JSON_THROW_ON_ERROR ) );
	fclose( $pipes[0] );
	$body = stream_get_contents( $pipes[1] );
	fclose( $pipes[1] );
	if ( proc_close( $process ) !== 0 ) {
		throw new RuntimeException( 'Node publisher failed.' );
	}
	return json_decode( $body, true, 512, JSON_THROW_ON_ERROR );
};
$fixture  = $publisher();
$enroll   = '/actions/setReleasePublisher';
$withdraw = '/actions/withdrawRelease';
$post     = static fn ( string $path, array $input ) => $wp->call( 'POST', $path, $input, 'admin' )[0];
$first    = $fixture['first'];
$second   = $fixture['second'];
$initial  = $fixture['old'];
$latest   = $fixture['next'];
$identity = array( 'product' => 'sample', 'releaseId' => 'new' );
$promotion = $identity + array( 'channel' => 'stable', 'fallbackReleaseIds' => array( 'old' ), 'minimumVersion' => '1.4.0' );
$updates  = "$home/releases/sample/updates/stable";
$resolve  = "$updates/resolve.json?role=compiler&abi=wasm:1";
$modern   = "$resolve&capability=host:2&capability=files";
$read     = static function ( string $url, string $cohort = '' ) use ( $get ): array {
	[$status, $body] = $get( $url, $cohort );
	return array( $status, json_decode( $body, true )['releaseId'] ?? null );
};

eq( 'unsigned downloads are never executable update candidates', $get( "$home/releases/spacefast-cli/updates/stable/resolve.json" )[0], 404 );
eq( 'an editor cannot enroll a signing key', $wp->call( 'POST', $enroll, $first, 'editor' )[0], 403 );
eq( 'a release with an unknown publisher fails closed', $post( $publish, $initial ), 422 );
eq( 'enroll an Ed25519 publisher', $post( $enroll, $first ), 200 );
eq( 'key material cannot be replaced in place', $post( $enroll, array( 'publicKey' => $second['publicKey'] ) + $first ), 409 );
$unsigned = $initial;
unset( $unsigned['proof'] );
eq( 'enrollment rules out unsigned new publications', $post( $publish, $unsigned ), 422 );
eq( 'a modified version fails verification', $post( $publish, array( 'version' => '1.0.0' ) + $initial ), 422 );
eq( 'publish the signed compatible release', $post( $publish, $initial ), 200 );
eq( 'enroll the replacement key', $post( $enroll, $second ), 200 );
eq( 'retire the original key', $post( $enroll, array( 'status' => 'retired' ) + $first ), 200 );
eq( 'retired publishers cannot sign new releases', $post( $publish, $fixture['retired'] ), 422 );
eq( 'publish signed native and portable artifacts', $post( $publish, $latest ), 200 );
eq( 'publish a prerelease', $post( $publish, $fixture['beta'] ), 200 );
eq( 'prereleases cannot enter stable', $post( $promote, array( 'releaseId' => 'beta' ) + $promotion ), 422 );
eq( 'a separate channel can serve prereleases', $post( $promote, array( 'releaseId' => 'beta', 'channel' => 'beta' ) + $promotion ), 200 );
eq( 'a fallback below the minimum is invalid', $post( $promote, array( 'minimumVersion' => '1.6.0' ) + $promotion ), 422 );
eq( 'a partial rollout needs an approved fallback', $post( $promote, array( 'percent' => 50, 'fallbackReleaseIds' => array() ) + $promotion ), 422 );
eq( 'stage the new release', $post( $promote, array( 'percent' => 50 ) + $promotion ), 200 );
eq( 'without a cohort the previous build is offered', $read( $modern ), array( 200, 'old' ) );
eq( 'stable cohort enters the new release', $read( $modern, 'local' ), array( 200, 'new' ) );
eq( 'incompatible hosts use the approved fallback', $read( "$resolve&capability=host:2", 'local' ), array( 200, 'old' ) );
eq( 'an unknown ABI cannot receive an update', $get( "$updates/resolve.json?role=compiler&abi=unknown" )[0], 404 );
eq( 'complete rollout', $post( $promote, $promotion ), 200 );
[$status, $body, $headers] = $get( "$modern&current=1.0.0" );
$selection = json_decode( $body, true );
eq( 'a version below the supported floor must update', array( $status, $selection['required'] ?? null, $selection['artifact']['name'] ?? null ), array( 200, true, 'new.wasm' ) );
check( 'personalized update responses are not shared', str_contains( $headers['cache-control'] ?? '', 'no-store' ) );
eq( 'never offer a downgrade', $get( "$modern&current=3.0.0" )[0], 204 );
[$status, $body] = $get( "$home/releases/sample/versions/new/release.json" );
$document = json_decode( $body, true );
eq( 'the resolved manifest is pinned by its exact bytes', $selection['digest'] ?? null, 'sha256:' . hash( 'sha256', $body ) );
eq( 'Node accepts the signed public manifest emitted by WordPress', $publisher( array( 'keys' => array( $second ), 'baseUrl' => $home, 'manifest' => $document ) ), true );
$tauri = "$updates/linux/x86_64/tauri.json";
eq( 'Tauri receives the native signature', json_decode( $get( "$tauri?current=1.0.0" )[1], true )['signature'] ?? null, $latest['artifacts'][1]['signature'] );
eq( 'Tauri gets an empty response for a current build', $get( "$tauri?current=2.0.0" )[0], 204 );
$appcast = simplexml_load_string( $get( "$updates/darwin/arm64/appcast.xml" )[1] );
eq( 'Sparkle reads the signed enclosure', (string) $appcast->channel->item->enclosure->attributes( 'sparkle', true )->edSignature, $latest['artifacts'][2]['signature'] );
eq( 'Electron gets the matching installer integrity', str_contains( $get( "$updates/windows/x64/latest.yml" )[1], $latest['artifacts'][3]['sha512'] ), true );
eq( 'an editor cannot withdraw software', $wp->call( 'POST', $withdraw, $identity, 'editor' )[0], 403 );
eq( 'withdraw the release from all channels', $post( $withdraw, $identity ), 200 );
eq( 'the channel falls back immediately', $read( $modern ), array( 200, 'old' ) );
eq( 'a withdrawn version returns Gone', $get( "$home/releases/sample/versions/new/release.json" )[0], 410 );
eq( 'withdrawn releases cannot be promoted', $post( $promote, $promotion ), 410 );
eq( 'revoke the old publisher', $post( $enroll, array( 'status' => 'revoked' ) + $first ), 200 );
// Reach the storage boundary directly, as a retirement that read the active key
// before revocation would. The current row must win over that stale decision.
$conflict = null;
try {
	$wp->plugin()->db()->update( 'release_publishers', array( 'status' => 'retired' ), array( 'publisherKey' => 'sample/first' ) );
} catch ( \SpacePress\HttpError $e ) {
	$conflict = array( $e->status, $e->errorCode );
}
eq( 'a stale retirement cannot undo revocation', $conflict, array( 409, 'publisher_locked' ) );
eq( 'revocation is final', $post( $enroll, $first ), 409 );
$alias = array( 'keyId' => 'alias', 'publicKey' => str_replace( "\n", "\r\n", trim( $first['publicKey'] ) ) ) + $first;
eq( 'a new key ID cannot revive a revoked key', $post( $enroll, $alias ), 409 );
eq( 'another product has its own key registry', $post( $enroll, array( 'product' => 'independent' ) + $alias ), 200 );
eq( 'revocation removes the last compatible release', $get( $modern )[0], 404 );
eq( 'a revoked key invalidates the historical manifest', $get( "$home/releases/sample/versions/old/release.json" )[0], 410 );
eq( 'history excludes both withdrawn and revoked builds', array_column( json_decode( $get( "$home/releases/sample/index.json" )[1], true )['releases'], 'releaseId' ), array( 'beta' ) );

// The same generated client a release job uses talks to the isolated site's real Abilities.
$installed = $publisher( array( 'origin' => $home, 'credential' => $wp->appPassword( 'admin' ) ), 'install' );
eq( 'the installer promotes the signed CLI release', $installed['releaseId'] ?? null, 'v1-2-3' );
[$status, $body] = $get( "$home/" );
check( 'the catalog follows promotion and keeps the other product empty', 200 === $status && str_contains( $body, 'Spacefast CLI' ) && str_contains( $body, 'spacefast-linux-x64.tar.gz' ) && str_contains( $body, '/versions/v1-2-3/release.json' ) && str_contains( $body, 'No stable release available.' ) && ! str_contains( $body, 'hello.txt' ), $status );
[$status, $body] = $get( "$home/releases/spacefast-cli/updates/stable/resolve.json?os=linux&architecture=amd64&role=cli" );
eq( 'an updater resolves the promoted CLI archive', array( $status, json_decode( $body, true )['artifact']['name'] ?? null ), array( 200, 'spacefast-linux-x64.tar.gz' ) );

finish( 'releases example' );
