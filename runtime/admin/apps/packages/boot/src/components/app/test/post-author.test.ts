import { store as coreStore } from '@wordpress/core-data';
import { dispatch, select } from '@wordpress/data';
import { embedPostAuthor } from '../post-author';

beforeAll( async () => {
	await dispatch( coreStore ).addEntities( [
		{ kind: 'postType', name: 'post', baseURL: '/wp/v2/posts' },
		{ kind: 'postType', name: 'note', baseURL: '/journal/v1/notes' },
		{ kind: 'postType', name: 'attachment', baseURL: '/wp/v2/media' },
		{ kind: 'postType', name: 'wp_navigation', baseURL: '/wp/v2/navigation' },
	] );
	await dispatch( coreStore ).finishResolution( 'getEntitiesConfig', [ 'postType' ] );
} );

it( 'does not start post type discovery on unrelated admin screens', async () => {
	const options = { path: '/wp/v2/users/42?context=edit' };
	const core = dispatch( coreStore );
	await core.invalidateResolution( 'getEntitiesConfig', [ 'postType' ] );
	try {
		expect( await embedPostAuthor( options, async ( request ) => request ) ).toBe( options );
		expect( select( coreStore ).hasStartedResolution( 'getEntitiesConfig', [ 'postType' ] ) ).toBe( false );
	} finally {
		await core.finishResolution( 'getEntitiesConfig', [ 'postType' ] );
	}
} );

it.each( [ '/wp/v2/posts', '/journal/v1/notes' ] )(
	'requests the saved author alongside the editable record at %s',
	async ( base ) => {
		const path = base + '/42?context=edit';
		const request = await embedPostAuthor( { path, parse: false }, async ( options ) => options );
		expect( request ).toEqual( { path: path + '&_embed=author', parse: false } );
	}
);

it.each( [
	{ path: '/wp/v2/posts/42?context=edit', method: 'POST' },
	{ path: '/wp/v2/posts/42?context=view' },
	{ path: '/wp/v2/posts/42?context=edit&_fields%5B0%5D=id' },
	{ path: '/wp/v2/posts/42?context=edit&_embed%5B0%5D=wp%3Aterm' },
	{ path: '/wp/v2/posts?context=edit' },
	{ path: '/wp/v2/posts/42/revisions/3?context=edit' },
	{ path: '/wp/v2/users/42?context=edit' },
	{ path: '/wp/v2/media/42?context=edit' },
	{ path: '/wp/v2/navigation/42?context=edit' },
] )( 'leaves other requests unchanged: %o', async ( options ) => {
	expect( await embedPostAuthor( options, async ( request ) => request ) ).toBe( options );
} );
