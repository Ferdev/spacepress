import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { adminAt, submitSignIn } from './sign-in';

const harness = JSON.parse(
	readFileSync(
		process.env.SP_WP_HARNESS ??
			fileURLToPath( new URL( '../../../../tests/wp/.harness.json', import.meta.url ) ),
		'utf8'
	)
);
const site: string = harness.url;

test( 'standalone Identity keeps application rows out of People and returns to the dashboard', async ( { page } ) => {
	const errors: string[] = [];
	page.on( 'pageerror', ( error ) => errors.push( error.message ) );
	await page.goto( `${ site }/wp-admin/admin.php?page=spacepress-identity` );
	await submitSignIn( page, 'admin', 'spacepress-test-admin' );

	const nav = page.getByRole( 'navigation', { name: 'Identity' } );
	const table = page.getByRole( 'table' );
	await expect( table.getByRole( 'cell' ).first() ).toBeVisible();
	await nav.getByRole( 'link', { name: 'Applications' } ).click();
	const app = table.getByRole( 'row' ).filter( { hasText: harness.identity.clientId } );
	await expect( app.getByText( `${ site }/auth/callback`, { exact: true } ) ).toBeVisible();
	await expect( app.getByText( 'Enabled', { exact: true } ) ).toBeVisible();

	const register = page.getByRole( 'button', { name: 'Register application' } );
	await register.click();
	await page.getByLabel( 'Application name', { exact: true } ).press( 'Escape' );
	await expect( register ).toBeFocused();
	await register.click();

	// Applications rows have no emails. They used to crash the People view
	// during the render before its request completed, even on mobile.
	await nav.getByRole( 'link', { name: 'People' } ).click();
	await expect( table.getByRole( 'columnheader', { name: /emails/i } ) ).toBeVisible();
	await expect( table.getByRole( 'cell' ).first() ).toBeVisible();
	await expect( app ).toHaveCount( 0 );
	await expect( page.getByLabel( 'Application name', { exact: true } ) ).toHaveCount( 0 );
	await expect( page.locator( '#wpadminbar' ) ).toBeHidden();
	await page.setViewportSize( { width: 390, height: 844 } );
	await expect( page.getByRole( 'grid' ).getByRole( 'row' ).first() ).toBeVisible();
	await nav.getByRole( 'link', { name: 'Applications' } ).click();
	const mobileApp = page.getByRole( 'row' ).filter( { hasText: harness.identity.clientId } );
	await mobileApp.getByRole( 'button', { name: 'Actions' } ).click();
	await expect( page.getByRole( 'menuitem', { name: 'Disable application' } ) ).toBeVisible();
	await page.keyboard.press( 'Escape' );
	await expect( page.getByRole( 'link', { name: /Open account portal/ } ) ).toHaveAttribute( 'href', `${ site }/identity` );
	await page.getByRole( 'link', { name: 'Dashboard', exact: true } ).click();
	await expect( page ).toHaveURL( adminAt( site, '/' ) );
	expect( errors ).toEqual( [] );
} );
