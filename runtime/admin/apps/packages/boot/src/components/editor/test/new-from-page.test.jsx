import { fireEvent, render, screen, within } from '@testing-library/react';
import apiFetch from '@wordpress/api-fetch';
import { NewFromPage } from '../new-from-page';

jest.mock( '@wordpress/api-fetch', () => jest.fn() );

it( 'keeps the title on a slug collision and opens the new draft separately after retrying', async () => {
	apiFetch.mockImplementation( async ( { path, method, data } ) => {
		if ( path !== '/spacepress-admin/v1/pages/12/copy' || method !== 'POST' ) throw new Error( 'Wrong source page' );
		if ( data.slug === 'about' ) throw new Error( 'Address in use' );
		if ( data.slug !== 'about-us' || data.title !== 'Our team' ) throw new Error( 'Incorrect draft details' );
		return { edit: '/wp-admin/new/types/page/edit/14' };
	} );
	render( <NewFromPage postId="12" postType="page" /> );
	fireEvent.click( screen.getByRole( 'button', { name: 'Create page from this' } ) );
	const title = screen.getByRole( 'textbox', { name: 'Page title' } );
	const slug = screen.getByRole( 'textbox', { name: 'Slug' } );
	const save = screen.getByRole( 'button', { name: 'Create draft' } );
	expect( save ).toBeDisabled();
	fireEvent.change( title, { target: { value: 'Our team' } } );
	fireEvent.change( slug, { target: { value: 'about' } } );
	fireEvent.click( save );
	const dialog = within( screen.getByRole( 'dialog' ) );
	expect( await dialog.findByText( 'Address in use' ) ).toBeVisible();
	expect( title ).toHaveValue( 'Our team' );
	fireEvent.change( slug, { target: { value: 'about-us' } } );
	fireEvent.click( save );
	const edit = await screen.findByRole( 'link', { name: 'Open draft in a new tab' } );
	expect( edit ).toHaveAttribute( 'href', '/wp-admin/new/types/page/edit/14' );
	expect( edit ).toHaveAttribute( 'target', '_blank' );
} );
