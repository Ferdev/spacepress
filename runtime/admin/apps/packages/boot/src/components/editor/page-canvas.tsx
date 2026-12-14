import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { mountSiteLayout } from './site-layout';
import { BlockPlacement } from './block-placement';
import { SectionFocus } from './section-focus';
import { NewFromPage } from './new-from-page';
import { IconButton } from '@wordpress/ui';
import { arrowLeft, styles } from '@wordpress/icons';
import { PostLastRevision, store as editorStore } from '@wordpress/editor';
// @ts-expect-error - @wordpress/block-editor does not ship declarations.
import { store as blockStore } from '@wordpress/block-editor';
import { useDispatch, useSelect } from '@wordpress/data';
import { useRefEffect } from '@wordpress/compose';
import { __ } from '@wordpress/i18n';
import { store as adminStore } from '../../store';
import type { PageEditing } from '../../store/types';
import { isEmbedded } from '../../embed';
import { returnPath } from '../../return-link';

type SiteLayout = {
	postId: string;
	postType: string;
	styles: string[];
	layout: string | null;
	canCopyPage: boolean;
};

// A server preview can grow by a full viewport. Wait for preceding previews
// before scrolling, and abandon the jump as soon as the user takes over.
function revealBlock(
	body: HTMLElement,
	find: () => HTMLElement | null,
	select?: ( node: HTMLElement ) => void,
	onCancel?: () => void
) {
	const observer = new MutationObserver( reveal );
	function reveal() {
		const node = find();
		if ( ! node ) return;
		for ( const spinner of body.querySelectorAll( '.sp-inline-block .components-spinner' ) ) {
			if ( node.contains( spinner ) || spinner.compareDocumentPosition( node ) & Node.DOCUMENT_POSITION_FOLLOWING ) return;
		}
		cleanup();
		select?.( node );
		node.scrollIntoView( { block: 'center' } );
	}
	function cancel() {
		cleanup();
		onCancel?.();
	}
	function cleanup() {
		observer.disconnect();
		body.removeEventListener( 'pointerdown', cancel );
		body.removeEventListener( 'keydown', cancel );
	}
	body.addEventListener( 'pointerdown', cancel );
	body.addEventListener( 'keydown', cancel );
	observer.observe( body, { childList: true, subtree: true } );
	reveal();
	return cleanup;
}

function revealAtIndex( body: HTMLElement, index: number ) {
	return revealBlock( body, () => body.querySelectorAll< HTMLElement >( '.is-root-container > [data-block]:not(.is-revision-removed)' )[ index ] ?? null );
}

export function usePageCanvas( postType: string, postId: string, preview: boolean ) {
	const target = useSelect( ( select ) => select( adminStore ).getDashboardContext().inplace, [] );
	const page = ! preview && target?.postType === postType && target.postId === postId ? target : null;
	const [ body, setBody ] = useState< HTMLElement | null >( null );
	const [ presentation, setPresentation ] = useState< PageEditing | null >( null );
	const [ styled, setStyled ] = useState( true );
	const [ resolved, setResolved ] = useState< SiteLayout | null >( null );
	const supported = ! preview && ! postType.startsWith( 'wp_' ) && /^[1-9][0-9]*$/.test( postId );
	const site = supported && resolved?.postId === postId && resolved.postType === postType ? resolved : null;
	useEffect( () => {
		if ( ! supported ) return;
		const controller = new AbortController();
		void apiFetch< SiteLayout >( {
			path: '/spacepress-admin/v1/page-canvas/' + postId,
			signal: controller.signal,
		} ).then( ( value ) => {
			if ( ! controller.signal.aborted ) setResolved( value );
		} ).catch( () => {
			// A site can run a different runtime release. Keep the document editor available.
			if ( ! controller.signal.aborted ) setResolved( { postId, postType, styles: [], layout: null, canCopyPage: false } );
		} );
		return () => controller.abort();
	}, [ postId, postType, supported ] );
	const focused = useRef< PageEditing | null >( null );
	const clientId = useSelect( ( select ) => {
		if ( page?.block == null || focused.current === page ) return null;
		const editor = select( editorStore );
		if ( editor.getCurrentPostType() !== postType || String( editor.getCurrentPostId() ) !== postId ) return null;
		return select( blockStore ).getBlockOrder()[ page.block ] ?? null;
	}, [ page, postType, postId ] );
	const { selectBlock } = useDispatch( blockStore );
	const mountStyles = useCallback( ( body: HTMLElement ) => {
		const doc = body.ownerDocument;
		// App CSS can style the document canvas, never wp-admin itself.
		if ( ! styled || doc === document || ( ! site && ! page ) ) return;
		const unmount = site?.layout ? mountSiteLayout( body, site.layout ) : undefined;
		const canvas = doc.createElement( 'style' );
		canvas.textContent = `
			.is-root-container > .sp-inline-block { max-width: none }
			.is-root-container:not(.is-preview-mode) .sp-inline-preview [data-sp-edit] { cursor: text }
			.is-root-container:not(.is-preview-mode) .sp-inline-preview [data-sp-edit]:is(:focus-visible, :hover) {
				outline: 1px dashed currentColor;
				outline-offset: 3px;
			}
		`;
		doc.head.append( canvas );
		const sheets = ( site?.styles.length ? site.styles : page?.styles ?? [] ).map( ( href ) => {
			const link = doc.createElement( 'link' );
			link.rel = 'stylesheet';
			link.href = href;
			doc.head.append( link );
			return link;
		} );
		return () => {
			unmount?.();
			canvas.remove();
			sheets.forEach( ( link ) => link.remove() );
		};
	}, [ page, site, styled ] );
	const revisionBlock = useRef< number | null >( null );
	const lastSelection = useRef< number | null >( null );
	const styleRef = useRefEffect( ( body: HTMLElement ) => {
		const unmount = mountStyles( body );
		return () => {
			const blocks = Array.from( body.querySelectorAll( '.is-root-container > [data-block]' ) );
			const index = blocks.findIndex( ( block ) => block.matches( '.is-selected, .has-child-selected' ) );
			lastSelection.current = index < 0 ? null : index;
			unmount?.();
		};
	}, [ mountStyles ] );
	// Gutenberg's RevisionsCanvas mounts a separate VisualEditor with its own
	// contentRef. Its React portal creates the body after the iframe loads.
	const revisionsRef = useRefEffect( ( root: HTMLElement ) => {
		if ( ! site && ! page ) return;
		const selector = '.editor-revisions-canvas__content iframe[name="editor-canvas"]';
		let dispose: ( () => void ) | undefined;
		function attach() {
			const doc = root.querySelector< HTMLIFrameElement >( selector )?.contentDocument;
			dispose?.();
			dispose = undefined;
			if ( ! doc ) return;
			const observer = new MutationObserver( mount );
			function mount() {
				const body = doc?.querySelector< HTMLElement >( 'body.editor-styles-wrapper' );
				if ( ! body ) return;
				observer.disconnect();
				const unmount = mountStyles( body );
				const index = lastSelection.current ?? page?.block ?? null;
				revisionBlock.current = index;
				const cancel = index === null ? undefined : revealAtIndex( body, index );
				dispose = () => { cancel?.(); unmount?.(); };
			}
			dispose = () => observer.disconnect();
			observer.observe( doc, { childList: true, subtree: true } );
			mount();
		}
		function loaded( event: Event ) {
			if ( event.target instanceof HTMLIFrameElement && event.target.name === 'editor-canvas' ) attach();
		}
		root.addEventListener( 'load', loaded, true );
		attach();
		return () => {
			root.removeEventListener( 'load', loaded, true );
			dispose?.();
		};
	}, [ mountStyles, page, site ] );
	const focusRef = useRefEffect( ( body: HTMLElement ) => {
		const index = revisionBlock.current;
		if ( index != null ) {
			revisionBlock.current = null;
			return revealAtIndex( body, index );
		}
		if ( page?.block == null || focused.current === page ) return;
		const consume = () => { focused.current = page; };
		return revealBlock(
			body,
			() => site && clientId ? body.querySelector< HTMLElement >( '[data-block="' + clientId + '"]' ) : null,
			( node ) => {
				// A block index alone also occurs on ordinary scrolling pages.
				if ( node.querySelector( ':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])' ) ) {
					setPresentation( page );
				}
				consume();
				void selectBlock( clientId, null );
			},
			consume
		);
	}, [ page, site, clientId, selectBlock ] );
	return { page, site, body, setBody, deck: presentation === page, styleRef, focusRef, revisionsRef, styled, setStyled };
}

export function PageNavigation( { page, site, styled, setStyled, body, deck, children }: {
	body: HTMLElement | null;
	deck: boolean;
	page: PageEditing | null;
	site: SiteLayout | null;
	children: ReactNode;
	styled: boolean;
	setStyled: ( value: boolean ) => void;
} ) {
	function leave() {
		if ( isEmbedded() && window.parent !== window ) {
			window.parent.postMessage( { type: 'spacepress:close-editor' }, window.location.origin );
		} else {
			try {
				window.sessionStorage.setItem( 'spacepress:back-to-page', '1' );
			} catch {
				// The hosting bar can restore scroll only if this tab permits storage.
			}
			window.location.assign( returnPath() ?? '/' );
		}
	}
	return (
		<nav className="spacepress-page-navigation" data-sp-page-exit={ page ? '' : undefined } aria-label={ __( 'Page editing', 'spacepress-admin' ) }>
			{ page ? (
				<IconButton variant="minimal" tone="neutral" icon={ arrowLeft }
					label={ __( 'Back to page', 'spacepress-admin' ) } onClick={ leave } />
			) : children }
			{ ( site?.layout || site?.styles.length || page?.styles.length ) ? (
				<IconButton variant="minimal" tone="neutral" icon={ styles }
					label={ __( 'Use page styles', 'spacepress-admin' ) }
					aria-pressed={ styled } onClick={ () => setStyled( ! styled ) } />
			) : null }
			{ page && body && <SectionFocus key={ page.postId } body={ body } deck={ deck } initial={ page.block } /> }
			<BlockPlacement />
			{ site?.canCopyPage && <NewFromPage postId={ site.postId } postType={ site.postType } /> }
			{ page?.history && <PostLastRevision /> }
		</nav>
	);
}
