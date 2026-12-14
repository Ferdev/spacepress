import { useLayoutEffect, useState } from 'react';
// @ts-expect-error - @wordpress/block-editor does not ship declarations.
import { store as blockStore } from '@wordpress/block-editor';
import { hasBlockSupport } from '@wordpress/blocks';
import { useDispatch, useSelect } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';
import { __ } from '@wordpress/i18n';
import { chevronLeft, chevronRight, fullscreen, plusCircle } from '@wordpress/icons';
import { IconButton } from '@wordpress/ui';

// Gutenberg merges adjacent RichText blocks at the caret boundary, including
// siblings hidden by focus. Leave deletions inside the visible section alone.
function preventHiddenMerge( this: HTMLElement, event: KeyboardEvent ) {
	if ( event.isComposing || ( event.key !== 'Backspace' && event.key !== 'Delete' ) ) return;
	// WordPress can dispatch key events on the iframe body. The selection
	// identifies the editable field that owns the keystroke.
	const selection = this.ownerDocument.getSelection();
	if ( ! selection?.isCollapsed || ! selection.anchorNode ) return;
	const anchor = selection.anchorNode;
	const field = ( anchor.nodeType === Node.ELEMENT_NODE ? anchor as Element : anchor.parentElement )
		?.closest( '.block-editor-rich-text__editable' );
	const root = field?.closest( '.is-root-container > [data-block]' );
	if ( ! root ) return;
	const edge = this.ownerDocument.createRange();
	edge.selectNodeContents( root );
	if ( event.key === 'Backspace' ) edge.setEnd( selection.anchorNode, selection.anchorOffset );
	else edge.setStart( selection.anchorNode, selection.anchorOffset );
	if ( ! edge.toString() ) event.preventDefault();
}

// Focus is a view of Gutenberg's existing document. Keep the entire tree
// mounted so List View, nested selections and undo keep their client IDs.
export function SectionFocus( { body, deck, initial }: {
	body: HTMLElement;
	deck: boolean;
	initial: number | null;
} ) {
	const [ override, setOverride ] = useState< boolean | null >( null );
	const [ last, setLast ] = useState< string | null >( null );
	const { selectBlock, duplicateBlocks } = useDispatch( blockStore );
	const { setIsListViewOpened } = useDispatch( editorStore );
	const { order, current, multiple, canDuplicate, listOpen } = useSelect( ( select ) => {
		const blocks = select( blockStore );
		const ids: string[] = blocks.getBlockOrder();
		const selected = blocks.getSelectedBlockClientId();
		const root = selected && blocks.getBlockHierarchyRootClientId( selected );
		const id = [ root, last, ids[ initial ?? 0 ], ids[ 0 ] ].find( ( value ) => ids.includes( value ) );
		const name = id && blocks.getBlockName( id );
		return {
			order: ids,
			current: id,
			multiple: blocks.hasMultiSelection(),
			canDuplicate: name && blocks.getBlockEditingMode( id ) === 'default' &&
				hasBlockSupport( name, 'multiple', true ) && blocks.canInsertBlockType( name, '' ),
			listOpen: select( editorStore ).isListViewOpened(),
		};
	}, [ last, initial ] );
	const focused = ( override ?? deck ) && ! multiple;
	useLayoutEffect( () => {
		if ( current ) setLast( current );
	}, [ current ] );
	useLayoutEffect( () => {
		if ( ! focused || ! current ) return;
		const doc = body.ownerDocument;
		const style = doc.createElement( 'style' );
		const active = '[data-block="' + CSS.escape( current ) + '"]';
		style.textContent = `
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			[data-sp-layout],
			.is-root-container:has(> ${ active }) > [data-block]:not(${ active }) { display: none !important }
			.is-root-container > ${ active } { margin-block: 0 !important }
		`;
		if ( deck ) {
			style.textContent += `
				.is-root-container:has(> ${ active }) { min-height: 100dvh; align-content: center }
				.is-root-container > ${ active } > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`;
		}
		doc.head.append( style );
		body.addEventListener( 'keydown', preventHiddenMerge, true );
		doc.scrollingElement?.scrollTo( 0, 0 );
		return () => {
			body.removeEventListener( 'keydown', preventHiddenMerge, true );
			style.remove();
			body.querySelector( '.is-root-container > ' + active )?.scrollIntoView( { block: 'center' } );
		};
	}, [ body, current, focused, deck ] );

	if ( ! current || ( order.length < 2 && ! focused && ! deck ) ) return null;
	const index = order.indexOf( current );
	return (
		<div className="spacepress-section-focus">
			<IconButton variant="minimal" tone="neutral" icon={ fullscreen }
				label={ deck ? __( 'Focus slide', 'spacepress-admin' ) : __( 'Focus section', 'spacepress-admin' ) }
				aria-pressed={ focused } disabled={ multiple }
				onClick={ () => setOverride( ! focused ) } />
			{ focused && <>
				<IconButton variant="minimal" tone="neutral" icon={ chevronLeft }
					label={ deck ? __( 'Previous slide', 'spacepress-admin' ) : __( 'Previous section', 'spacepress-admin' ) }
					disabled={ index === 0 } onClick={ () => void selectBlock( order[ index - 1 ], null ) } />
				<button type="button" className="spacepress-section-focus__position"
					aria-label={ __( 'Toggle List View', 'spacepress-admin' ) } aria-pressed={ listOpen }
					onClick={ () => void setIsListViewOpened( ! listOpen ) }>
					<span aria-live="polite">{ index + 1 } / { order.length }</span>
				</button>
				<IconButton variant="minimal" tone="neutral" icon={ chevronRight }
					label={ deck ? __( 'Next slide', 'spacepress-admin' ) : __( 'Next section', 'spacepress-admin' ) }
					disabled={ index === order.length - 1 } onClick={ () => void selectBlock( order[ index + 1 ], null ) } />
				{ canDuplicate && <IconButton variant="minimal" tone="neutral" icon={ plusCircle }
					label={ deck ? __( 'Duplicate slide', 'spacepress-admin' ) : __( 'Duplicate section', 'spacepress-admin' ) }
					onClick={ () => void duplicateBlocks( [ current ] ) } /> }
			</> }
		</div>
	);
}
