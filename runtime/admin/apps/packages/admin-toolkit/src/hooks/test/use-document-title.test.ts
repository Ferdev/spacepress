import { renderHook } from '@testing-library/react';
import useDocumentTitle from '../use-document-title';

let mockName: string | undefined;
jest.mock( '@wordpress/core-data', () => ( { store: 'core' } ) );
jest.mock( '@wordpress/data', () => ( {
	useSelect: ( selector ) => selector( () => ( {
		getEntityRecord: () => ( { name: mockName } ),
	} ) ),
} ) );

afterEach( () => {
	mockName = undefined;
	delete window.spAdmin;
	document.body.classList.remove( 'is-embedded' );
	document.title = '';
} );

test( 'uses the host title until the site name loads', () => {
	window.spAdmin = { documentTitle: 'Spacefast Dashboard' };
	const { rerender } = renderHook( () => useDocumentTitle( 'Media' ) );
	expect( document.title ).toBe( 'Media — Spacefast Dashboard' );
	mockName = 'Arts &amp; Crafts';
	rerender();
	expect( document.title ).toBe( 'Media — Arts & Crafts' );
} );

test( 'older hosts keep the standalone and embedded fallbacks', () => {
	const { unmount } = renderHook( () => useDocumentTitle( 'Media' ) );
	expect( document.title ).toBe( 'Media — SpacePress Admin' );
	unmount();
	document.body.classList.add( 'is-embedded' );
	renderHook( () => useDocumentTitle( 'Media' ) );
	expect( document.title ).toBe( 'Media — Content' );
} );
