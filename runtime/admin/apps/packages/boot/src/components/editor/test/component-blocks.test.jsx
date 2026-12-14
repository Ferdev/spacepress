import { fireEvent, render, screen, within } from '@testing-library/react';
import * as components from '@wordpress/components';
import * as element from '@wordpress/element';
import * as i18n from '@wordpress/i18n';
import * as url from '@wordpress/url';

// Load the editor script with real WordPress controls. Only the surrounding
// editor slots, network and the app's compiled React adapter are fixtures.
const blocks = {};
const apiFetch = jest.fn();
const card = {
	tag: 'PriceCard',
	reactIsland: 'demo/PriceCard',
	attributes: { size: { type: 'string' }, tone: { type: 'string' } },
	fields: {
		size: { kind: 'choice', label: 'Size', options: [ 'small', 'large' ] },
		tone: { kind: 'choice', label: 'Tone', options: [ 'light', 'dark' ] },
	},
	required: [ 'size' ],
};

beforeAll( () => {
	window.wp = {
		components, element, i18n, url, apiFetch,
		blocks: {
			getBlockType: ( name ) => blocks[ name ],
			registerBlockType: ( name, type ) => { blocks[ name ] = type; },
		},
		blockEditor: {
			useBlockProps: ( props ) => props,
			InspectorControls: ( { children } ) => <aside>{ children }</aside>,
			BlockControls: element.Fragment,
			MediaUpload: () => null,
			MediaUploadCheck: () => null,
		},
		data: { select: () => ( {} ) },
	};
	window.spContentBlocks = {
		'demo/price-card': card,
		'demo/badge': { tag: 'Badge', reactIsland: 'demo/Badge', fields: {} },
	};
	window.spInline = require( '../../../../../../../../SpacePress/Content/client/inline' );
	require( '../../../../../../../../SpacePress/Content/client/blocks' );
} );

it( 'distinguishes components by content in List View and preserves their type in the inspector', () => {
	const { title, __experimentalLabel: label } = blocks[ 'demo/price-card' ];
	expect( title ).toBe( 'Price Card' );
	const attributes = { title: {}, headline: 'Business plan' };
	expect( label( attributes, { context: 'list-view' } ) ).toBe( 'Business plan' );
	expect( label( attributes, { context: 'visual' } ) ).toBeUndefined();
} );

function Card() {
	const [ attributes, setAttributes ] = element.useState( { size: 'small' } );
	const Edit = blocks[ 'demo/price-card' ].edit;
	return <Edit attributes={ attributes } setAttributes={ ( patch ) => setAttributes( { ...attributes, ...patch } ) } />;
}

it( 'edits the live React preview from both the block toolbar and inspector', async () => {
	const adapter = {
		mount( node, props ) {
			const update = ( values ) => { node.textContent = values.size + ' ' + ( values.tone || 'auto' ); };
			update( props );
			return { update, unmount: () => {} };
		},
	};
	window.spReactBlocks = { 'demo/price-card': adapter };
	render( <Card /> );
	const inspector = within( screen.getByRole( 'complementary' ) );
	const size = inspector.getByLabelText( 'Size' );
	const tone = inspector.getByLabelText( 'Tone' );
	expect( Array.from( size.options, ( option ) => option.value ) ).toEqual( [ 'small', 'large' ] );
	fireEvent.click( screen.getByRole( 'button', { name: /Size/ } ) );
	expect( await screen.findByRole( 'menuitemradio', { name: 'small' } ) ).toBeChecked();
	fireEvent.click( screen.getByRole( 'menuitemradio', { name: 'large' } ) );
	expect( size ).toHaveValue( 'large' );
	fireEvent.change( tone, { target: { value: 'dark' } } );
	expect( screen.getByText( 'large dark' ) ).toBeInTheDocument();
	fireEvent.change( tone, { target: { value: '' } } );
	expect( within( tone ).getByRole( 'option', { name: 'Not set' } ) ).toHaveProperty( 'selected', true );
	expect( screen.getByText( 'large auto' ) ).toBeInTheDocument();
} );

it( 'picks up a React adapter loaded before the listener attaches and skips empty settings', () => {
	window.spReactBlocks = {};
	const Badge = blocks[ 'demo/badge' ].edit;
	function App() {
		element.useLayoutEffect( () => {
			window.spReactBlocks[ 'demo/badge' ] = {
				mount( node ) {
					node.textContent = 'Available';
					return { update: () => {}, unmount: () => {} };
				},
			};
			window.dispatchEvent( new CustomEvent( 'sp:react-block-ready', { detail: { name: 'demo/badge' } } ) );
		}, [] );
		return <Badge attributes={ {} } />;
	}
	render( <App /> );
	expect( screen.getByText( 'Available' ) ).toBeInTheDocument();
	expect( screen.queryByRole( 'complementary' ) ).toBeNull();
} );

it( 'renders revision previews with only the component attributes accepted by WordPress', async () => {
	window.spReactBlocks = {};
	const Edit = blocks[ 'demo/price-card' ].edit;
	const attributes = Object.freeze( { size: 'large', tone: 'dark', __revisionDiffStatus: 'added' } );
	apiFetch.mockImplementationOnce( async ( { data } ) => {
		if ( '__revisionDiffStatus' in data.attributes ) throw new Error( 'rest_additional_properties_forbidden' );
		return { rendered: data.attributes.size + ' ' + data.attributes.tone + ' card' };
	} );
	render( <Edit attributes={ attributes } /> );
	expect( await screen.findByText( 'large dark card' ) ).toBeInTheDocument();
} );

it( 'retries an empty preview and keeps the last preview and settings after a failed edit', async () => {
	window.spReactBlocks = {};
	apiFetch.mockResolvedValueOnce( { rendered: '' } )
		.mockResolvedValueOnce( { rendered: '<strong>small card</strong>' } )
		.mockRejectedValueOnce( new Error( 'offline' ) )
		.mockImplementationOnce( async ( { data } ) => ( { rendered: data.attributes.size + ' card' } ) );
	const { container } = render( <Card /> );
	fireEvent.click( await screen.findByRole( 'button', { name: 'Retry preview' } ) );
	expect( await screen.findByText( 'small card' ) ).toBeInTheDocument();
	const size = screen.getByLabelText( 'Size', { selector: 'select' } );
	fireEvent.change( size, { target: { value: 'large' } } );
	expect( await within( container ).findByText( 'The block preview is out of date.' ) ).toBeInTheDocument();
	expect( screen.getByText( 'small card' ) ).toBeInTheDocument();
	expect( size ).toHaveValue( 'large' );
	fireEvent.click( screen.getByRole( 'button', { name: 'Retry preview' } ) );
	expect( await screen.findByText( 'large card' ) ).toBeInTheDocument();
	expect( screen.queryByRole( 'button', { name: 'Retry preview' } ) ).toBeNull();
} );
