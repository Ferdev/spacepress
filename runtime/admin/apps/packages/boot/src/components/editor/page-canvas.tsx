import { useEffect, useRef, useState, type ReactNode } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { mountSiteLayout } from './site-layout';
import { BlockPlacement } from './block-placement';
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

export function usePageCanvas( postType: string, postId: string, preview: boolean ) {
	const target = useSelect( ( select ) => select( adminStore ).getDashboardContext().inplace, [] );
	const page = ! preview && target?.postType === postType && target.postId === postId ? target : null;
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
	const styleRef = useRefEffect( ( body: HTMLElement ) => {
		const doc = body.ownerDocument;
		// App CSS can style the document canvas, never wp-admin itself.
		if ( ! styled || doc === document || ( ! site && ! page ) ) return;
		const unmount = site?.layout ? mountSiteLayout( body, site.layout ) : undefined;
		const canvas = doc.createElement( 'style' );
		canvas.textContent = `
			.is-root-container > .sp-inline-block { max-width: none }
			.sp-inline-preview [data-sp-edit] { cursor: text }
			.sp-inline-preview [data-sp-edit]:is(:focus-visible, :hover) {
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
	const focusRef = useRefEffect( ( body: HTMLElement ) => {
		if ( ! page || ! clientId || focused.current === page ) return;
		// The store can be ready before the iframe has mounted its block list.
		const observer = new MutationObserver( focus );
		function focus() {
			const node = body.querySelector< HTMLElement >( '[data-block="' + clientId + '"]' );
			if ( ! node || ! site ) return;
			// Earlier server previews can still grow by a full viewport. Wait for
			// their first layout, and let a user interaction cancel pending focus.
			const loading = body.querySelectorAll( '.sp-inline-block .components-spinner' );
			for ( const spinner of loading ) {
				if ( node.contains( spinner ) || spinner.compareDocumentPosition( node ) & Node.DOCUMENT_POSITION_FOLLOWING ) return;
			}
			observer.disconnect();
			focused.current = page;
			void selectBlock( clientId, null );
			node.scrollIntoView( { block: 'center' } );
		}
		function cancel() {
			focused.current = page;
			observer.disconnect();
		}
		body.addEventListener( 'pointerdown', cancel, { once: true } );
		body.addEventListener( 'keydown', cancel, { once: true } );
		observer.observe( body, { childList: true, subtree: true } );
		focus();
		return () => {
			observer.disconnect();
			body.removeEventListener( 'pointerdown', cancel );
			body.removeEventListener( 'keydown', cancel );
		};
	}, [ page, site, clientId, selectBlock ] );
	return { page, site, styleRef, focusRef, styled, setStyled };
}

export function PageNavigation( { page, site, styled, setStyled, children }: {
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
			<BlockPlacement />
			{ site?.canCopyPage && <NewFromPage postId={ site.postId } postType={ site.postType } /> }
			{ page?.history && <PostLastRevision /> }
		</nav>
	);
}
