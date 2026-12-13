import { act, fireEvent, render, screen } from '@testing-library/react';
import { createBlock, registerBlockType } from '@wordpress/blocks';
import { store as blockStore } from '@wordpress/block-editor';
import { dispatch, select } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';
import { BlockPlacement } from '../block-placement';

jest.mock( '@wordpress/fields', () => ( {} ) );

const block = 'placement/item';
const group = 'placement/group';
const edit = dispatch( blockStore );
const blocks = select( blockStore );
const item = ( name ) => screen.getByRole( 'menuitem', { name } );
const open = () => fireEvent.click( screen.getByRole( 'button', { name: 'Block placement' } ) );

beforeAll( () => {
	for ( const [ name, title ] of [ [ block, 'Item' ], [ group, 'Group' ] ] ) {
		registerBlockType( name, { apiVersion: 3, title, category: 'text', edit: () => null, save: () => null } );
	}
} );

function setup( lock = {} ) {
	const one = createBlock( block, { lock } );
	const two = createBlock( block );
	const child = createBlock( block );
	const box = createBlock( group, {}, [ child ] );
	edit.resetBlocks( [ one, two, box ] );
	edit.updateBlockListSettings( box.clientId, { allowedBlocks: [ block ] } );
	edit.selectBlock( one.clientId );
	render( <BlockPlacement /> );
	return [ one.clientId, two.clientId, box.clientId, child.clientId ];
}

function moveTo( id ) {
	open();
	fireEvent.click( item( /Move block/ ) );
	act( () => { edit.selectBlock( id ); } );
}

it( 'previews the original gap and moves down and back up with the moved block selected', () => {
	const [ one, two, box ] = setup();
	moveTo( two );
	expect( screen.queryByRole( 'menuitem', { name: 'Move before' } ) ).toBeNull();
	fireEvent.focus( item( 'Move after' ) );
	expect( blocks.getBlockInsertionPoint() ).toMatchObject( { index: 2 } );
	fireEvent.click( item( 'Move after' ) );
	expect( blocks.getBlockOrder() ).toEqual( [ two, one, box ] );
	expect( blocks.getSelectedBlockClientId() ).toBe( one );
	expect( blocks.isBlockInsertionPointVisible() ).toBe( false );
	moveTo( two );
	fireEvent.click( item( 'Move before' ) );
	expect( blocks.getBlockOrder() ).toEqual( [ one, two, box ] );
} );

it( 'moves into an allowed container, selects parent and child, then moves back out', () => {
	const [ one, two, box, child ] = setup();
	moveTo( box );
	fireEvent.click( item( 'Move inside' ) );
	expect( blocks.getBlockOrder( box ) ).toEqual( [ child, one ] );
	open();
	fireEvent.mouseEnter( item( /Parent.*Group/ ) );
	expect( blocks.isBlockHighlighted( box ) ).toBe( true );
	fireEvent.click( item( /Parent.*Group/ ) );
	expect( blocks.isBlockHighlighted( box ) ).toBe( false );
	expect( blocks.getSelectedBlockClientId() ).toBe( box );
	open();
	fireEvent.focus( item( /2\. Item/ ) );
	expect( blocks.isBlockHighlighted( one ) ).toBe( true );
	fireEvent.click( item( /2\. Item/ ) );
	expect( blocks.getSelectedBlockClientId() ).toBe( one );
	moveTo( two );
	fireEvent.click( item( 'Move before' ) );
	expect( blocks.getBlockOrder() ).toEqual( [ one, two, box ] );
	expect( blocks.getBlockOrder( box ) ).toEqual( [ child ] );
} );

it( 'rechecks container restrictions and abandons a move when the source becomes locked', () => {
	const [ one, two, box ] = setup();
	moveTo( box );
	expect( item( 'Move inside' ) ).toBeEnabled();
	act( () => { edit.updateBlockListSettings( box, { allowedBlocks: [ group ] } ); } );
	expect( screen.queryByRole( 'menuitem', { name: 'Move inside' } ) ).toBeNull();
	act( () => { edit.updateBlockListSettings( box, { allowedBlocks: [ block ] } ); } );
	expect( item( 'Move inside' ) ).toBeEnabled();
	act( () => { edit.setHasControlledInnerBlocks( box, true ); } );
	expect( screen.queryByRole( 'menuitem', { name: 'Move inside' } ) ).toBeNull();
	act( () => { edit.updateBlockAttributes( one, { lock: { move: true } } ); } );
	expect( screen.queryByRole( 'menuitem', { name: 'Cancel move' } ) ).toBeNull();
	fireEvent.click( item( 'Open List View' ) );
	expect( select( editorStore ).isListViewOpened() ).toBe( true );
	expect( blocks.getBlockOrder() ).toEqual( [ one, two, box ] );
} );

it( 'does not move into descendants or across a removal lock', () => {
	const [ one, two, box, child ] = setup( { remove: true } );
	moveTo( box );
	expect( screen.queryByRole( 'menuitem', { name: 'Move inside' } ) ).toBeNull();
	fireEvent.click( item( 'Cancel move' ) );
	expect( blocks.getSelectedBlockClientId() ).toBe( one );
	act( () => { edit.selectBlock( box ); } );
	moveTo( child );
	expect( screen.queryByRole( 'menuitem', { name: /^Move/ } ) ).toBeNull();
	fireEvent.click( item( 'Cancel move' ) );
	expect( blocks.getBlockOrder() ).toEqual( [ one, two, box ] );
} );

it( 'honors move locks and opens the editor inserter at an allowed nested boundary', () => {
	const [ , , box, child ] = setup( { move: true } );
	open();
	expect( screen.queryByRole( 'menuitem', { name: /Move block/ } ) ).toBeNull();
	expect( screen.queryByRole( 'menuitem', { name: 'Insert inside' } ) ).toBeNull();
	act( () => { edit.selectBlock( child ); } );
	fireEvent.mouseEnter( item( 'Insert before' ) );
	expect( blocks.getBlockInsertionPoint() ).toMatchObject( { rootClientId: box, index: 0 } );
	fireEvent.click( item( 'Insert before' ) );
	expect( select( editorStore ).isInserterOpened() ).toBe( true );
	expect( blocks.getBlockOrder( box ) ).toEqual( [ child ] );
} );
