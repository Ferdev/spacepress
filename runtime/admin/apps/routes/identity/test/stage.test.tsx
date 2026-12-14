import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import apiFetch from '@wordpress/api-fetch';
import IdentityStage from '../stage';

jest.mock( '@wordpress/api-fetch', () => jest.fn() );
jest.mock( '@wordpress/core-data', () => ( {
	...jest.requireActual( '@wordpress/core-data' ),
	useEntityRecords: () => ( { records: [], hasResolved: true, totalPages: 0 } ),
} ) );
jest.mock( '@spacepress-admin/admin-toolkit', () => ( {
	Page: ( { tabs, actions, children } ) => <>{ tabs }{ actions }{ children }</>,
} ) );
jest.mock( '@spacepress-admin/dataviews', () => ( {
	filterSortAndPaginate: () => ( { data: [] } ),
	DataViews: () => null,
} ) );

it( 'retries only the same unconfirmed application with the previous key', async () => {
	const user = userEvent.setup();
	const first = Promise.withResolvers< unknown >();
	const requests = jest.mocked( apiFetch );
	requests.mockReset()
		.mockResolvedValueOnce( { data: [] } )
		.mockReturnValueOnce( first.promise )
		.mockRejectedValueOnce( new Error( 'Retry failed' ) )
		.mockRejectedValueOnce( new Error( 'Different submission failed' ) )
		.mockResolvedValue( { data: [] } );
	const registration = () => requests.mock.calls
		.map( ( [ request ] ) => request )
		.filter( ( request ) => request.method === 'POST' && request.path === '/spacepress-identity/v1/admin/applications' )
		.at( -1 )?.data;

	const { container } = render( <IdentityStage /> );
	await user.click( screen.getByRole( 'tab', { name: 'Applications' } ) );
	const name = await screen.findByRole( 'textbox', { name: 'Name' } );
	const redirect = screen.getByRole( 'textbox', { name: 'Redirect URI' } );
	const origin = screen.getByRole( 'textbox', { name: 'Allowed Origin' } );
	const add = screen.getByRole( 'button', { name: 'Add Application' } );
	const fill = ( title: string ) => {
		fireEvent.change( name, { target: { value: title } } );
		fireEvent.change( redirect, { target: { value: 'https://app.test/cb' } } );
		fireEvent.change( origin, { target: { value: 'https://app.test' } } );
	};
	fill( 'Journal' );
	await user.click( add );
	const original = registration();
	expect( original ).toEqual( {
		name: 'Journal', redirect_uri: 'https://app.test/cb', origin: 'https://app.test',
		idempotency_key: expect.any( String ),
	} );
	for ( const input of [ name, redirect, origin ] ) expect( input ).toBeDisabled();
	await act( async () => first.reject( new Error( 'Lost response' ) ) );
	await user.type( name, ' ' );
	await user.click( add );
	await waitFor( () => expect( container ).toHaveTextContent( 'Retry failed' ) );
	expect( registration() ).toEqual( original );

	await user.type( name, 'Reader' );
	await user.click( add );
	await waitFor( () => expect( container ).toHaveTextContent( 'Different submission failed' ) );
	const changed = registration();
	expect( changed.name ).toBe( 'Journal Reader' );
	expect( changed.idempotency_key ).not.toBe( original.idempotency_key );
	fill( 'Journal' );
	await user.click( add );
	await waitFor( () => expect( name ).toHaveValue( '' ) );
	expect( registration() ).toEqual( original );
	fill( 'Journal' );
	await user.click( add );
	await waitFor( () => expect( name ).toHaveValue( '' ) );
	expect( registration().idempotency_key ).not.toBe( original.idempotency_key );
} );

it( 'keeps Rotate Keys disabled until the refreshed list replaces the old one', async () => {
	const user = userEvent.setup();
	const list = ( kid: string ) => ( { data: { keys: { keys: [ { kid } ] } } } );
	const refresh = Promise.withResolvers< ReturnType< typeof list > >();
	jest.mocked( apiFetch ).mockReset()
		.mockResolvedValueOnce( list( 'previous' ) )
		.mockResolvedValueOnce( { data: {} } )
		.mockReturnValueOnce( refresh.promise );

	const { container } = render( <IdentityStage /> );
	await user.click( screen.getByRole( 'tab', { name: 'Authentication' } ) );
	const rotate = await screen.findByRole( 'button', { name: 'Rotate Keys' } );
	await user.click( rotate );
	await waitFor( () => expect( container ).toHaveTextContent( 'Signing keys rotated.' ) );
	expect( screen.getByText( /kid: previous/ ) ).toBeVisible();
	expect( rotate ).toHaveAttribute( 'aria-disabled', 'true' );

	await act( async () => refresh.resolve( list( 'current' ) ) );
	expect( screen.getByText( /kid: current/ ) ).toBeVisible();
	expect( screen.queryByText( /kid: previous/ ) ).toBeNull();
	expect( rotate ).not.toHaveAttribute( 'aria-disabled', 'true' );
} );
