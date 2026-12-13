import { useCallback, useEffect, useState } from 'react';
import apiFetch from '@wordpress/api-fetch';
import { Notice } from '@wordpress/components';
import { Button, InputControl, Spinner, Tabs } from '@wordpress/ui';
import { buttonProps } from '@spacepress/admin-ui';
import '@spacepress/admin-ui/styles.css';
import { __ } from '@wordpress/i18n';
import { Page } from '@spacepress-admin/admin-toolkit';
import { IdentityRows, isRow, type Row } from './identity-rows';
import './style.scss';

type TabKey =
	| 'people'
	| 'organizations'
	| 'applications'
	| 'sessions'
	| 'authentication'
	| 'security-events';

const TABS: Array< { key: TabKey; label: string } > = [
	{ key: 'people', label: __( 'People', 'spacepress-admin' ) },
	{ key: 'organizations', label: __( 'Organizations', 'spacepress-admin' ) },
	{ key: 'applications', label: __( 'Applications', 'spacepress-admin' ) },
	{ key: 'sessions', label: __( 'Sessions', 'spacepress-admin' ) },
	{ key: 'authentication', label: __( 'Authentication', 'spacepress-admin' ) },
	{
		key: 'security-events',
		label: __( 'Security Events', 'spacepress-admin' ),
	},
];

function errorMessage( err: unknown ): string {
	if ( err && typeof err === 'object' ) {
		const record = err as Record< string, unknown >;
		if (
			record.error &&
			typeof record.error === 'object' &&
			'message' in record.error
		) {
			return String( ( record.error as { message: unknown } ).message );
		}
		if ( 'message' in record ) {
			return String( record.message );
		}
	}
	return __( 'Unable to complete request.', 'spacepress-admin' );
}

async function identityRequest< T = unknown >(
	op: string,
	method: 'GET' | 'POST' = 'GET',
	data?: Record< string, unknown >
): Promise< T > {
	const res = await apiFetch< { data?: T } >( {
		path: `/spacepress-identity/v1/admin/${ op }`,
		method,
		data,
	} );
	return ( res && typeof res === 'object' && 'data' in res
		? res.data
		: res ) as T;
}

function randomIdempotencyKey(): string {
	const chars =
		'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
	let out = '';
	for ( let i = 0; i < 24; i++ ) {
		out += chars[ Math.floor( Math.random() * chars.length ) ];
	}
	return out;
}

export default function IdentityStage() {
	const [ tab, setTab ] = useState< TabKey >( 'people' );
	const [ loaded, setLoaded ] = useState< { tab: TabKey; value: unknown } | null >(
		null
	);
	const [ loading, setLoading ] = useState( true );
	const [ busy, setBusy ] = useState( false );
	const [ error, setError ] = useState( '' );
	const [ notice, setNotice ] = useState( '' );
	const [ revision, setRevision ] = useState( 0 );

	// New OAuth Application form state
	const [ appName, setAppName ] = useState( '' );
	const [ appRedirect, setAppRedirect ] = useState( '' );
	const [ appOrigin, setAppOrigin ] = useState( '' );

	const reload = useCallback( () => setRevision( ( r ) => r + 1 ), [] );

	useEffect( () => {
		let active = true;
		setLoading( true );
		setError( '' );
		setLoaded( ( prev ) => ( prev?.tab === tab ? prev : null ) );
		identityRequest( tab )
			.then( ( res ) => {
				if ( active ) {
					setLoaded( { tab, value: res } );
					setLoading( false );
				}
			} )
			.catch( ( err: unknown ) => {
				if ( active ) {
					setLoaded( null );
					setError( errorMessage( err ) );
					setLoading( false );
				}
			} );
		return () => {
			active = false;
		};
	}, [ tab, revision ] );

	const runMutation = async (
		fn: () => Promise< unknown >,
		successMessage: string
	) => {
		setBusy( true );
		setError( '' );
		setNotice( '' );
		try {
			await fn();
			setNotice( successMessage );
			reload();
		} catch ( err: unknown ) {
			setError( errorMessage( err ) );
		} finally {
			setBusy( false );
		}
	};

	const renderBody = () => {
		if ( loading && loaded?.tab !== tab ) {
			return (
				<div className="sp-identity-loading">
					<Spinner />
					<span>{ __( 'Loading…', 'spacepress-admin' ) }</span>
				</div>
			);
		}
		if ( ! loaded || loaded.tab !== tab ) {
			return null;
		}
		const data = loaded.value;

		const rows = Array.isArray( data ) ? data.filter( isRow ) : [];

		if ( tab === 'people' ) {
			const suspended = ( item: Row ) => item?.status === 'suspended' || item?.suspended === true;
			return (
				<IdentityRows section={ tab } rows={ rows } loading={ loading } actions={ [ {
					id: 'suspend',
					label: ( items ) => suspended( items[ 0 ] )
						? __( 'Reactivate account', 'spacepress-admin' )
						: __( 'Suspend account', 'spacepress-admin' ),
					isEligible: () => ! busy,
					callback: ( [ item ] ) => {
						const id = String( item.id ?? item.wp_user_id );
						void runMutation(
							() => identityRequest( 'people/suspend', 'POST', { id, suspended: ! suspended( item ) } ),
							suspended( item )
								? __( 'Account reactivated.', 'spacepress-admin' )
								: __( 'Account suspended.', 'spacepress-admin' )
						);
					},
				} ] } />
			);
		}

		if ( tab === 'organizations' || tab === 'security-events' ) {
			return <IdentityRows section={ tab } rows={ rows } loading={ loading } />;
		}
		if ( tab === 'applications' ) {
			return (
				<>
					<form
						className="sp-identity-card"
						onSubmit={ ( e ) => {
							e.preventDefault();
							if ( ! appName.trim() || ! appRedirect.trim() || ! appOrigin.trim() ) {
								return;
							}
							void runMutation( async () => {
								await identityRequest(
									'applications',
									'POST',
									{
										name: appName.trim(),
										redirect_uri: appRedirect.trim(),
										origin: appOrigin.trim(),
										idempotency_key: randomIdempotencyKey(),
									}
								);
								setAppName( '' );
								setAppRedirect( '' );
								setAppOrigin( '' );
							}, __( 'OAuth application registered.', 'spacepress-admin' ) );
						} }
					>
						<h3>{ __( 'Register OAuth Application', 'spacepress-admin' ) }</h3>
						<div className="sp-identity-form-grid">
							<InputControl
								className="sp-ui-field"
								label={ __( 'Name', 'spacepress-admin' ) }
								value={ appName }
								onValueChange={ setAppName }
								placeholder="My Client App"
							/>
							<InputControl
								className="sp-ui-field"
								label={ __( 'Redirect URI', 'spacepress-admin' ) }
								value={ appRedirect }
								onValueChange={ setAppRedirect }
								placeholder="https://app.example.com/callback"
							/>
							<InputControl
								className="sp-ui-field"
								label={ __( 'Allowed Origin', 'spacepress-admin' ) }
								value={ appOrigin }
								onValueChange={ setAppOrigin }
								placeholder="https://app.example.com"
							/>
							<Button
								type="submit"
								{ ...buttonProps( 'primary' ) }
								disabled={
									busy ||
									! appName.trim() ||
									! appRedirect.trim() ||
									! appOrigin.trim()
								}
							>
								{ __( 'Add Application', 'spacepress-admin' ) }
							</Button>
						</div>
					</form>

					<IdentityRows section={ tab } rows={ rows } loading={ loading } actions={ [ {
						id: 'status',
						label: ( items ) => Number( items[ 0 ]?.enabled ) === 1
							? __( 'Disable application', 'spacepress-admin' )
							: __( 'Enable application', 'spacepress-admin' ),
						isEligible: () => ! busy,
						callback: ( [ item ] ) => {
							const enabled = Number( item.enabled ) !== 1;
							void runMutation(
								() => identityRequest( 'applications/status', 'POST', { id: String( item.id ), enabled } ),
								enabled
									? __( 'Application enabled.', 'spacepress-admin' )
									: __( 'Application disabled.', 'spacepress-admin' )
							);
						},
					} ] } />
				</>
			);
		}

		if ( tab === 'sessions' ) {
			return (
				<IdentityRows section={ tab } rows={ rows } loading={ loading } actions={ [ {
					id: 'revoke',
					label: __( 'Revoke session', 'spacepress-admin' ),
					isEligible: ( item ) => ! busy && ! item.revoked_at,
					callback: ( [ item ] ) => {
						void runMutation(
							() => identityRequest( 'sessions/revoke', 'POST', {
								user_id: String( item.wp_user_id ),
								id: String( item.id ),
							} ),
							__( 'Session revoked.', 'spacepress-admin' )
						);
					},
				} ] } />
			);
		}

		const auth = isRow( data ) ? data : {};
		const providers = Array.isArray( auth.providers )
			? auth.providers.map( String )
			: [];
		const callbacks =
			auth.callbacks && typeof auth.callbacks === 'object'
				? ( auth.callbacks as Record< string, unknown > )
				: {};
		const keysObj =
			auth.keys && typeof auth.keys === 'object'
				? ( auth.keys as { keys?: Row[] } )
				: {};
		const jwks = Array.isArray( keysObj.keys ) ? keysObj.keys : [];
		return (
			<>
				<div className="sp-identity-card">
					<h3>{ __( 'Sign-in Providers', 'spacepress-admin' ) }</h3>
					{ providers.length === 0 ? (
						<p className="sp-identity-muted">
							{ __( 'Email & password sign-in active. No external OAuth providers configured.', 'spacepress-admin' ) }
						</p>
					) : (
						<table className="sp-identity-table">
							<thead>
								<tr>
									<th>{ __( 'Provider', 'spacepress-admin' ) }</th>
									<th>{ __( 'Redirect URI', 'spacepress-admin' ) }</th>
								</tr>
							</thead>
							<tbody>
								{ providers.map( ( p ) => (
									<tr key={ p }>
										<td>
											<span className="sp-identity-badge is-success">
												{ p }
											</span>
										</td>
										<td className="sp-identity-code">
											{ String( callbacks[ p ] ?? '—' ) }
										</td>
									</tr>
								) ) }
							</tbody>
						</table>
					) }
					<p className="sp-identity-muted">
						{ __(
							'Add Google with SP_IDENTITY_GOOGLE_CLIENT_ID and SP_IDENTITY_GOOGLE_CLIENT_SECRET, or an OpenID Connect provider with discovery and a UserInfo endpoint (Okta, Auth0, Microsoft Entra ID, Keycloak) with SP_IDENTITY_OIDC_ISSUER, SP_IDENTITY_OIDC_CLIENT_ID, SP_IDENTITY_OIDC_CLIENT_SECRET and SP_IDENTITY_OIDC_NAME. Register the redirect URI shown with the provider.',
							'spacepress-admin'
						) }
					</p>
				</div>
				<div className="sp-identity-card">
					<div className="sp-identity-toolbar">
						<h3>{ __( 'Signing Keys (JWKS)', 'spacepress-admin' ) }</h3>
						<Button
							{ ...buttonProps( 'secondary' ) }
							disabled={ busy }
							onClick={ () =>
								void runMutation(
									() => identityRequest( 'keys/rotate', 'POST' ),
									__( 'Signing keys rotated.', 'spacepress-admin' )
								)
							}
						>
							{ __( 'Rotate Keys', 'spacepress-admin' ) }
						</Button>
					</div>
					<p className="sp-identity-muted">
						{ jwks.length } { __( 'active signing key(s).', 'spacepress-admin' ) }
					</p>
					{ jwks.map( ( k, idx ) => (
						<div key={ String( k.kid ?? idx ) } className="sp-identity-code">
							kid: { String( k.kid ?? '—' ) } ({ String( k.alg ?? k.kty ?? '' ) })
						</div>
					) ) }
				</div>
			</>
		);
	};

	const tabBar = (
		<Tabs.List
			className="sp-identity-tabs"
			aria-label={ __( 'Identity & Auth', 'spacepress-admin' ) }
		>
			{ TABS.map( ( item ) => (
				<Tabs.Tab key={ item.key } value={ item.key } className="sp-ui-tab">
					{ item.label }
				</Tabs.Tab>
			) ) }
		</Tabs.List>
	);

	return (
		<Tabs.Root
			className="sp-identity"
			value={ tab }
			onValueChange={ ( value ) => {
				const next = TABS.find( ( item ) => item.key === value );
				if ( next ) {
					setNotice( '' );
					setTab( next.key );
				}
			} }
		>
			<Page
				title={ __( 'Identity & Auth', 'spacepress-admin' ) }
				subTitle={ __(
					'Accounts, organizations, OAuth applications, sessions, and security logs.',
					'spacepress-admin'
				) }
				tabs={ tabBar }
				actions={
					<Button { ...buttonProps( 'secondary', 'compact' ) } onClick={ reload }>
						{ __( 'Refresh', 'spacepress-admin' ) }
					</Button>
				}
			>
				{ TABS.map( ( item ) => (
					<Tabs.Panel key={ item.key } value={ item.key }>
						{ tab === item.key && (
							<div className="sp-identity-body">
								{ error && (
									<Notice status="error" isDismissible onRemove={ () => setError( '' ) }>
										{ error }
									</Notice>
								) }
								{ notice && (
									<Notice status="success" isDismissible onRemove={ () => setNotice( '' ) }>
										{ notice }
									</Notice>
								) }
								{ renderBody() }
							</div>
						) }
					</Tabs.Panel>
				) ) }
			</Page>
		</Tabs.Root>
	);
}
