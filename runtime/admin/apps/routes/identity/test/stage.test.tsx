import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import apiFetch from '@wordpress/api-fetch';
import IdentityStage from '../stage';

jest.mock( '@wordpress/api-fetch', () => jest.fn() );
jest.mock( '@spacepress-admin/admin-toolkit', () => ( {
	Page: ( { tabs, actions, children } ) => <>{ tabs }{ actions }{ children }</>,
} ) );
jest.mock( '@spacepress-admin/dataviews', () => ( {
	filterSortAndPaginate: () => ( { data: [] } ),
	DataViews: () => null,
} ) );

it( 'keeps Rotate Keys disabled until the refreshed list replaces the old one', async () => {
	const user = userEvent.setup();
	const list = ( kid: string ) => ( { data: { keys: { keys: [ { kid } ] } } } );
	const refresh = Promise.withResolvers< ReturnType< typeof list > >();
	jest.mocked( apiFetch )
		.mockResolvedValueOnce( { data: [] } )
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
