import { act, render } from '@testing-library/react';
import type { View } from '@spacepress-admin/dataviews';
import { IdentityRows, type Row } from '../identity-rows';

let mockResize: ( width: number ) => void;
let mockGrid: {
	view: View;
	data: Row[];
	onChangeView: ( view: View ) => void;
};

jest.mock( '@wordpress/compose', () => ( {
	...jest.requireActual( '@wordpress/compose' ),
	useResizeObserver: ( resize: ( entries: { contentRect: { width: number } }[] ) => void ) => {
		mockResize = ( width ) => resize( [ { contentRect: { width } } ] );
	},
} ) );

// Keep the real DataViews search, sort and pagination. Drive only the view
// controls directly so jsdom doesn't need to measure the table.
jest.mock( '@spacepress-admin/dataviews', () => ( {
	filterSortAndPaginate: jest.requireActual( '@wordpress/dataviews' ).filterSortAndPaginate,
	DataViews: ( props: typeof mockGrid ) => {
		mockGrid = props;
		return null;
	},
} ) );

it( 'searches the localized session dates and sorts by timestamp', () => {
	const earlier = new Date( 2026, 9, 20, 12 );
	const later = new Date( 2027, 3, 3, 12 );
	const start = { id: 'a', created_at: String( earlier.getTime() / 1000 ) };
	const end = { id: 'b', created_at: String( later.getTime() / 1000 ) };
	render( <IdentityRows section="sessions" rows={ [ end, start ] } loading={ false } /> );

	act( () => mockGrid.onChangeView( {
		...mockGrid.view,
		sort: { field: 'created_at', direction: 'asc' },
	} ) );
	expect( mockGrid.data ).toEqual( [ start, end ] );
	const search = new Intl.DateTimeFormat( undefined, {
		dateStyle: 'medium',
		timeStyle: 'short',
	} ).format( later );
	act( () => mockGrid.onChangeView( { ...mockGrid.view, search } ) );
	expect( mockGrid.data ).toEqual( [ end ] );
} );

it( 'keeps a hidden mobile title separate from the desktop Name column', () => {
	render( <IdentityRows section="organizations" rows={ [] } loading={ false } /> );
	act( () => mockResize( 390 ) );
	act( () => mockGrid.onChangeView( { ...mockGrid.view, showTitle: false } ) );
	act( () => mockResize( 1000 ) );
	expect( mockGrid.view ).toMatchObject( {
		type: 'table', fields: [ 'name', 'id', 'created_at' ],
	} );
	act( () => mockResize( 390 ) );
	expect( mockGrid.view ).toMatchObject( {
		type: 'list', titleField: 'name', showTitle: false, fields: [ 'id', 'created_at' ],
	} );
} );
