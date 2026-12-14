import { useEffect, useState } from 'react';
import { unlock } from '@spacepress-admin/admin-toolkit';
import apiFetch from '@wordpress/api-fetch';
import { DropdownMenu, MenuGroup, MenuItem, Spinner } from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';
import { store as editorStore } from '@wordpress/editor';
import { __, sprintf } from '@wordpress/i18n';
import { cloud } from '@wordpress/icons';

type Revision = { id: number; date: string; versionId?: string };

export function RevisionVersions( { postId, current }: { postId: string; current: string } ) {
	return (
		<DropdownMenu icon={ cloud } label={ __( 'Spacefast version history', 'spacepress-admin' ) }>
			{ ( { onClose } ) => (
				<MenuGroup label={ sprintf( __( 'Current build %s', 'spacepress-admin' ), current ) }>
					<RecentRevisions postId={ postId } onClose={ onClose } />
				</MenuGroup>
			) }
		</DropdownMenu>
	);
}

// Load on open so a save in this session immediately shows its serving build.
function RecentRevisions( { postId, onClose }: { postId: string; onClose: () => void } ) {
	const [ revisions, setRevisions ] = useState< Revision[] | null >( null );
	const [ failed, setFailed ] = useState( false );
	const disabled = useSelect( ( select ) => {
		const settings = select( editorStore ).getEditorSettings();
		return 'disableVisualRevisions' in settings && !! settings.disableVisualRevisions;
	}, [] );
	const { setCurrentRevisionId } = unlock( useDispatch( editorStore ) );
	useEffect( () => {
		const controller = new AbortController();
		void apiFetch< Revision[] >( {
			path: '/spacepress-admin/v1/page-canvas/' + postId + '?history=1',
			signal: controller.signal,
		} ).then( ( rows ) => {
			if ( controller.signal.aborted ) return;
			if ( Array.isArray( rows ) ) setRevisions( rows );
			else setFailed( true );
		} ).catch( () => {
			if ( ! controller.signal.aborted ) setFailed( true );
		} );
		return () => controller.abort();
	}, [ postId ] );
	if ( failed ) return <MenuItem disabled>{ __( 'Could not load revisions.', 'spacepress-admin' ) }</MenuItem>;
	if ( ! revisions ) return <Spinner />;
	if ( ! revisions.length ) return <MenuItem disabled>{ __( 'No saved revisions yet.', 'spacepress-admin' ) }</MenuItem>;
	return <>{ revisions.map( ( revision ) => (
		<MenuItem key={ revision.id } disabled={ disabled }
			info={ revision.versionId ? sprintf( __( 'Build %s', 'spacepress-admin' ), revision.versionId ) : __( 'Build unknown', 'spacepress-admin' ) }
			onClick={ () => { onClose(); setCurrentRevisionId( revision.id ); } }>
			{ new Date( revision.date ).toLocaleString() }
		</MenuItem>
	) ) }</>;
}
