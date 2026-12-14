import { unlock } from '@spacepress-admin/admin-toolkit';
import { addFilter } from '@wordpress/hooks';

type RevisionSelectors = {
	isRevisionsMode: () => boolean;
	getShownVersion?: () => unknown;
	getCurrentRevision: () => unknown;
};

// Block bindings receive the document's ID even while EntityProvider displays
// a revision. Read the editor's selected snapshot in the binding's own registry.
// Only undefined means the live document. A loading snapshot stays read-only.
addFilter( 'spacepress.fieldBindingRevision', 'spacepress/editor', ( _fallback: unknown, editor: unknown ) => {
	const revisions: RevisionSelectors = unlock( editor );
	if ( ! revisions.isRevisionsMode() ) return undefined;
	const shown = revisions.getShownVersion ?? revisions.getCurrentRevision;
	return shown() ?? null;
} );
