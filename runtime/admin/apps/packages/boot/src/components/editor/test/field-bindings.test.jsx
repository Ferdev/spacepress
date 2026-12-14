import { lock } from '../../../../../private-apis/src';
import * as hooks from '@wordpress/hooks';
import '../field-binding-revision';
import * as blocks from '@wordpress/blocks';
import { store as coreStore } from '@wordpress/core-data';
import { createRegistry } from '@wordpress/data';
import * as richText from '@wordpress/rich-text';

jest.mock( '@spacepress-admin/admin-toolkit', () => jest.requireActual( '../../../../../private-apis/src' ) );

const name = 'spacepress/field';
const context = { postType: 'sp_notes', postId: 7 };
const entity = [ 'postType', 'sp_notes', 7 ];
const args = { key: 'mood' };
let source;

beforeAll( () => {
	window.wp = { blocks, richText, hooks };
	window.spFieldBindings = {
		sp_notes: {
			mood: { label: 'Mood', writable: true },
			imprint: { label: 'Imprint', writable: false },
			missing: { label: 'Missing from response', writable: true },
		},
	};
	// Core preloads the server definition before running editor assets.
	blocks.registerBlockBindingsSource( {
		name, label: 'Collection fields', usesContext: [ 'postId', 'postType', 'query', 'queryId' ],
	} );
	require( '../../../../../../../../SpacePress/Content/client/bindings' );
	source = blocks.getBlockBindingsSource( name );
} );

function editor( allowed = true ) {
	const registry = createRegistry();
	registry.register( coreStore );
	const core = registry.dispatch( coreStore );
	core.addEntities( [ { kind: 'postType', name: 'sp_notes', baseURL: '/wp/v2/sp_notes' } ] );
	core.receiveEntityRecords( 'postType', 'sp_notes', {
		id: 7, meta: { mood: 'Calm <b>&</b>', imprint: 'Logo', other: 'Old' },
	} );
	core.receiveUserPermission( 'update/postType/sp_notes/7', allowed );
	const document = { getCurrentPostId: () => '7', getCurrentPostType: () => 'sp_notes' };
	const revisions = { isRevisionsMode: () => false };
	lock( document, revisions );
	const select = ( store ) => store === 'core/editor' ? document : registry.select( store );
	return { context, select, dispatch: registry.dispatch, revisions };
}

it( 'uses the Gutenberg entity draft for both directions without overwriting other pending fields', () => {
	const api = editor();
	const bindings = { content: { args } };
	expect( source.getFieldsList( api ) ).toEqual( [
		{ label: 'Mood', args, type: 'string' },
		{ label: 'Imprint', args: { key: 'imprint' }, type: 'string' },
	] );
	const { content } = source.getValues( { ...api, bindings } );
	expect( richText.RichTextData.fromHTMLString( content ).toPlainText() ).toBe( 'Calm <b>&</b>' );
	expect( source.canUserEditValue( { ...api, args } ) ).toBe( true );
	api.dispatch( 'core' ).editEntityRecord( ...entity, { meta: { other: 'Pending' } } );
	source.setValues( { ...api, bindings: { content: { args, newValue: richText.RichTextData.fromHTMLString( '<em>Bright</em> &amp; clear' ) } } } );
	expect( api.select( 'core' ).getEntityRecordEdits( ...entity ).meta ).toEqual( { mood: 'Bright & clear', other: 'Pending' } );
	expect( source.getValues( { ...api, bindings } ) ).toEqual( { content: 'Bright &amp; clear' } );
	source.setValues( { ...api, bindings: { content: { args, newValue: '' } } } );
	expect( source.getValues( { ...api, bindings } ) ).toEqual( { content: '' } );
} );

it( 'refuses a write outside the current document and rechecks field and record permissions at dispatch', () => {
	const api = editor();
	for ( const blocked of [
		{ ...api, context: { ...context, queryId: 0 } },
		{ ...api, context: { ...context, query: {} } },
		{ ...api, context: { ...context, postId: 8 } },
		{ ...api, context: { ...context, postType: 'post' } },
		{ ...api, args: { key: 'imprint' } },
		{ ...api, args: { key: 'other' } },
		{ ...api, args: { key: 'missing' } },
		editor( false ),
	] ) {
		const request = { args, ...blocked };
		expect( source.canUserEditValue( request ) ).toBe( false );
		source.setValues( { ...blocked, bindings: { content: { args: request.args, newValue: 'Denied' } } } );
		expect( blocked.select( 'core' ).hasEditsForEntityRecord( ...entity ) ).toBe( false );
	}
} );

it( 'reads only the selected revision, including while loading, and leaves pending edits alone', () => {
	const api = editor();
	const bindings = { content: { args }, title: { args: { key: 'imprint' } } };
	api.dispatch( 'core' ).editEntityRecord( ...entity, { meta: { mood: 'Unsaved' } } );
	const read = () => source.getValues( { ...api, bindings } );
	const tryWrite = () => {
		expect( source.canUserEditValue( { ...api, args } ) ).toBe( false );
		source.setValues( { ...api, bindings: { content: { args, newValue: 'Overwrite' } } } );
		expect( api.select( 'core' ).getEntityRecordEdits( ...entity ).meta ).toEqual( { mood: 'Unsaved' } );
	};
	api.revisions.isRevisionsMode = () => true;
	api.revisions.getCurrentRevision = () => null;
	expect( read() ).toEqual( {} );
	tryWrite();
	api.revisions.getCurrentRevision = () => ( { meta: { mood: 'Earlier' } } );
	expect( read() ).toEqual( { content: 'Earlier' } );
	tryWrite();
	api.revisions.getShownVersion = () => ( { meta: { mood: 'Browser backup' } } );
	expect( read() ).toEqual( { content: 'Browser backup' } );
	api.revisions.isRevisionsMode = () => false;
	expect( read() ).toEqual( { content: 'Unsaved', title: 'Logo' } );
	expect( source.canUserEditValue( { ...api, args } ) ).toBe( true );
} );

it( 'withholds draft fields in a standalone revision preview without an admin selector', () => {
	const api = editor();
	const select = ( store ) => store === 'core/block-editor'
		? { getSettings: () => ( { isPreviewMode: true } ) }
		: api.select( store );
	const bindings = { content: { args, newValue: 'Overwrite' } };
	window.wp.hooks = hooks.createHooks();
	try {
		expect( source.getValues( { ...api, select, bindings } ) ).toEqual( {} );
		expect( source.canUserEditValue( { ...api, select, args } ) ).toBe( false );
		source.setValues( { ...api, select, bindings } );
		expect( api.select( 'core' ).hasEditsForEntityRecord( ...entity ) ).toBe( false );
	} finally {
		window.wp.hooks = hooks;
	}
} );
