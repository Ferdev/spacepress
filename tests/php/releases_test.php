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
$get  = static function ( string $url ) use ( $home ): array {
	if ( ! str_starts_with( $url, "$home/" ) ) {
		throw new RuntimeException( 'Expected a URL on the local WordPress site.' );
	}
	$headers = array();
	$curl    = curl_init( $url );
	curl_setopt_array(
		$curl,
		array(
			CURLOPT_RETURNTRANSFER => true,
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
	'product'   => 'demo',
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
	'product'   => 'demo',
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

$base            = "$home/releases/demo/versions/r1";
[$status, $body] = $get( "$home/releases/demo/channels/stable.json" );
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
eq( 'publishing leaves the active channel unchanged', $stable( 'demo' ), array( 200, 'r1', '1.0' ) );
eq( 'promoting updates the existing channel', $wp->call( 'POST', $promote, $next, 'admin' )[0], 200 );
eq( 'the channel serves the new version', $stable( 'demo' ), array( 200, 'r2', '2.0' ) );
eq( 'the previous version remains immutable', json_decode( $get( "$base/release.json" )[1], true ), $manifest );
eq( 'an administrator can roll the pointer back', $wp->call( 'POST', $promote, $channel, 'admin' )[0], 200 );
eq( 'rollback restores the old version', $stable( 'demo' ), array( 200, 'r1', '1.0' ) );
eq( 'the other product still serves its own version', $stable( 'other' ), array( 200, 'r1', '9.0' ) );

[$status, $body] = $get( "$home/releases/demo/index.json" );
$history         = json_decode( $body, true );
eq( 'history follows publication order after rollback', array( $status, array_column( $history['releases'] ?? array(), 'releaseId' ) ), array( 200, array( 'r2', 'r1' ) ) );
eq( 'an invalid history cursor is rejected', $get( "$home/releases/demo/index.json?before=-1" )[0], 400 );
[$status, $body, $headers] = $get( "$home/releases/demo/feed.json" );
$feed                      = json_decode( $body, true );
eq( 'the JSON Feed uses the published product and artifacts', array( $status, $feed['version'] ?? null, $feed['items'][1]['attachments'][2]['url'] ?? null ), array( 200, 'https://jsonfeed.org/version/1.1', "$downloads/mirror.txt" ) );
check( 'the feed hides private origins', ! str_contains( $body, 'origin.example.test' ) && str_starts_with( $headers['content-type'] ?? '', 'application/feed+json' ) );
eq( 'a different digest cannot select a published download', $get( "$base/downloads/" . str_repeat( 'a', 64 ) . '/hello.txt' )[0], 404 );
eq( 'a direct link has no proxy route', $get( "$downloads/direct.txt" )[0], 404 );

finish( 'releases example' );
