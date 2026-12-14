import { useState } from 'react';
import { useDebounce } from '@wordpress/compose';
import { store as coreStore, useEntityRecords } from '@wordpress/core-data';
import { useDispatch } from '@wordpress/data';
import { decodeEntities } from '@wordpress/html-entities';
import { __ } from '@wordpress/i18n';
import { Button, Link } from '@wordpress/ui';
import {
	buttonProps,
	label,
	type PeopleViewLabels,
	type PeopleViewProps,
	type Person,
} from '@spacepress/admin-ui';
import type { ExtendedUser } from '../user/types';
import { isInviteUser, isSpaceMember, manageInText } from '../user/utils';
import { runAccountAction } from '../user-list/actions/account';

const labels: PeopleViewLabels = {
	search: __( 'Search people', 'spacepress-admin' ),
	person: __( 'Person', 'spacepress-admin' ),
	access: __( 'Access', 'spacepress-admin' ),
	status: __( 'Status', 'spacepress-admin' ),
	actions: __( 'Actions', 'spacepress-admin' ),
	team: __( 'Team member', 'spacepress-admin' ),
	direct: __( 'Space member', 'spacepress-admin' ),
	invitation: __( 'Invitation', 'spacepress-admin' ),
	appUser: __( 'App user', 'spacepress-admin' ),
	active: __( 'Active', 'spacepress-admin' ),
	pending: __( 'Pending', 'spacepress-admin' ),
	suspended: __( 'Suspended', 'spacepress-admin' ),
	deletionRequested: __( 'Deletion requested', 'spacepress-admin' ),
	deleted: __( 'Deleted', 'spacepress-admin' ),
	unknown: __( 'Unavailable', 'spacepress-admin' ),
	empty: __( 'No people yet.', 'spacepress-admin' ),
	noResults: __( 'No matching people found.', 'spacepress-admin' ),
	loading: __( 'Loading people…', 'spacepress-admin' ),
	previous: __( 'Previous', 'spacepress-admin' ),
	next: __( 'Next', 'spacepress-admin' ),
	retry: __( 'Try again', 'spacepress-admin' ),
};

function toPerson( user: ExtendedUser, canEditUsers: boolean ): Person {
	const account = user.sp_account;
	const member = isSpaceMember( user );
	const invitation = isInviteUser( user );
	const status = account?.status;
	const fallbackRole = member ? null : user.roles?.map( label ).join( ', ' ) || null;
	return {
		id: String( user.id ),
		kind: invitation ? 'invitation' : member ? 'member' : 'app_user',
		name: decodeEntities( user.name || '' ),
		email: ! member && canEditUsers ? user.email || null : null,
		role: account?.role ?? fallbackRole,
		source: member || invitation ? 'direct' : 'app',
		status: invitation ? 'pending' : status === 'none' ? 'active' : status ?? 'unknown',
		avatarUrl: user.avatar_urls?.[ '48' ] ?? null,
	};
}

export function useIdentityPeople( enabled: boolean ) {
	const [ search, setSearch ] = useState( '' );
	const [ query, setQuery ] = useState( { search: '', page: 1 } );
	const applySearch = useDebounce( setQuery, 250 );
	const boot = window.spAdmin;
	const canEditUsers = !! boot && typeof boot === 'object' &&
		'canEditUsers' in boot && boot.canEditUsers === true;
	const { invalidateResolution } = useDispatch( coreStore );
	// The same paginated users and account markers as Users, including host-managed members.
	const args = {
		...query,
		context: canEditUsers ? 'edit' : 'view',
		per_page: 20,
		orderby: 'id',
		order: 'desc',
		_fields: canEditUsers
			? 'id,name,email,roles,avatar_urls,sp_account,is_invite'
			: 'id,name,avatar_urls,sp_account,is_invite',
	};
	const { records, totalPages, status, hasResolved } =
		useEntityRecords< ExtendedUser >( 'root', 'user', args, { enabled } );
	const refresh = () => {
		void invalidateResolution( 'getEntityRecords', [ 'root', 'user', args ] );
	};
	const users = new Map( records?.map( ( user ) => [ String( user.id ), user ] ) );
	const view = {
		labels,
		people: records?.map( ( user ) => toPerson( user, canEditUsers ) ) ?? [],
		search,
		onSearch: ( value: string ) => {
			setSearch( value );
			applySearch( { search: value.trim(), page: 1 } );
		},
		loading: ! hasResolved || search.trim() !== query.search,
		hasNext: query.page < ( totalPages ?? 0 ),
		hasPrevious: query.page > 1,
		onPrevious: () => setQuery( { ...query, page: query.page - 1 } ),
		onNext: () => setQuery( { ...query, page: query.page + 1 } ),
		error: status === 'ERROR' ? __( 'Could not load people.', 'spacepress-admin' ) : undefined,
		onRetry: refresh,
	} satisfies PeopleViewProps;
	return { view, refresh, users };
}

export function PersonActions( {
	user,
	busy,
	run,
}: {
	user?: ExtendedUser;
	busy: boolean;
	run: ( action: () => Promise< unknown >, message: string ) => Promise< void >;
} ) {
	const account = user?.sp_account;
	if ( ! user || ! account || isInviteUser( user ) ) {
		return null;
	}
	if ( isSpaceMember( user ) ) {
		return account.manage_url ? (
			<Link href={ account.manage_url } openInNewTab>{ manageInText( account ) }</Link>
		) : null;
	}
	const suspended = account.status === 'suspended';
	if (
		account.type !== 'app' || account.can_manage !== true ||
		( ! suspended && account.status !== 'active' && account.status !== 'none' )
	) {
		return null;
	}
	return (
		<Button
			type="button"
			{ ...buttonProps( suspended ? 'secondary' : 'danger', 'compact' ) }
			disabled={ busy }
			onClick={ () =>
				void run(
					() => runAccountAction( user.id, suspended ? 'restore' : 'suspend' ),
					suspended
						? __( 'Account reactivated.', 'spacepress-admin' )
						: __( 'Suspended and signed out.', 'spacepress-admin' )
				)
			}
		>
			{ suspended
				? __( 'Reactivate', 'spacepress-admin' )
				: __( 'Suspend', 'spacepress-admin' ) }
		</Button>
	);
}
