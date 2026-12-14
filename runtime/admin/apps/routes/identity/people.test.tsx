import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import apiFetch from '@wordpress/api-fetch';
import IdentityStage from './stage';

jest.mock( '@wordpress/api-fetch', () => jest.fn() );
jest.mock( '@spacepress-admin/admin-toolkit', () => ( {
	Page: ( { children, actions, tabs } ) => <>{ tabs }{ actions }{ children }</>,
} ) );
jest.mock( '@spacepress/admin-ui/styles.css', () => ( {} ) );
jest.mock( './style.scss', () => ( {} ) );

it( 'pages all people, keeps members read-only, and refreshes the affected app account', async () => {
	const user = userEvent.setup();
	let suspended = false;
	jest.mocked( apiFetch ).mockImplementation( async ( { path, method } ) => {
		const url = new URL( path, 'https://example.test' );
		if ( url.pathname === '/wp/v2/users/me' ) {
			return { id: 1 };
		}
		if ( method === 'POST' && url.pathname === '/spacepress-admin/v1/users/4/suspend' ) {
			suspended = true;
			return {};
		}
		if ( method === 'POST' && url.pathname === '/spacepress-admin/v1/users/4/restore' ) {
			suspended = false;
			return {};
		}
		if ( url.pathname !== '/wp/v2/users' || url.searchParams.get( 'context' ) !== 'edit' ) {
			throw new Error( 'Unexpected request' );
		}
		const search = url.searchParams.get( 'search' );
		const page = Number( url.searchParams.get( 'page' ) );
		const perPage = Number( url.searchParams.get( 'per_page' ) );
		const users = [
			{ id: 1, name: 'Current user', sp_account: { type: 'app', status: 'active' } },
			{ id: 2, name: 'Space manager', sp_account: { type: 'member', role: 'Manager', status: 'active', manage_url: 'https://example.test/share' } },
			{ id: 3, name: 'Archived user', sp_account: { type: 'app', status: 'deleted' } },
			{ id: 4, name: 'App customer', sp_account: { type: 'app', status: suspended ? 'suspended' : 'active' } },
			...Array.from( { length: perPage - 4 }, ( _, index ) => ( {
				id: index + 10, name: `Member ${ index }`, sp_account: { type: 'member', status: 'active' },
			} ) ),
			{ id: 5, name: 'Oldest user', sp_account: { type: 'app', status: 'none' } },
		].filter( ( item ) => ! search || item.name.includes( search ) );
		return {
			headers: { get: ( key: string ) => String( key === 'X-WP-TotalPages'
				? Math.ceil( users.length / perPage )
				: users.length ) },
			json: async () => users.slice( ( page - 1 ) * perPage, page * perPage ),
		};
	} );
	render( <IdentityStage /> );

	const manager = within( await screen.findByRole( 'row', { name: /Space manager/ } ) );
	expect( manager.getByText( 'Manager' ) ).toBeInTheDocument();
	expect( manager.getByRole( 'link' ) ).toHaveAttribute( 'href', 'https://example.test/share' );
	for ( const name of [ /Space manager/, /Current user/, /Archived user/ ] ) {
		expect( within( screen.getByRole( 'row', { name } ) ).queryByRole( 'button' ) ).not.toBeInTheDocument();
	}
	await user.click( await screen.findByRole( 'button', { name: 'Suspend' } ) );
	expect( await screen.findByText( 'Suspended' ) ).toBeInTheDocument();
	await user.click( screen.getByRole( 'button', { name: 'Reactivate' } ) );
	expect( await screen.findByRole( 'row', { name: /App customer.*Active/ } ) ).toBeInTheDocument();

	await user.click( screen.getByRole( 'button', { name: 'Next' } ) );
	expect( await screen.findByText( 'Oldest user' ) ).toBeInTheDocument();
	const search = screen.getByRole( 'searchbox', { name: 'Search people' } );
	await user.type( search, 'manager' );
	expect( await screen.findByText( 'Space manager' ) ).toBeInTheDocument();
	expect( screen.queryByText( 'Oldest user' ) ).not.toBeInTheDocument();
	expect( screen.queryByText( 'App customer' ) ).not.toBeInTheDocument();
	expect( search ).toHaveFocus();
} );
