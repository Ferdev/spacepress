// The real title and block list stay in Gutenberg's React tree. Render the
// layout around them as inert siblings. No app script, link, form or embed
// should run inside the authenticated editing document.
const tags = new Set( (
	'header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 ' +
	'strong em small b i time figure figcaption picture img hr br address blockquote'
).split( ' ' ) );

function copy( doc: Document, node: Node ): Node | null {
	if ( node.nodeType === Node.TEXT_NODE ) return doc.createTextNode( node.textContent ?? '' );
	if ( node.nodeType !== Node.ELEMENT_NODE ) return null;
	const source = node as Element;
	const tag = source.localName;
	if ( ! tags.has( tag ) ) return null;
	const element = doc.createElement( tag );
	element.className = source.getAttribute( 'class' ) ?? '';
	if ( tag === 'img' ) {
		const src = source.getAttribute( 'src' );
		const url = src && URL.canParse( src, window.location.origin ) ? new URL( src, window.location.origin ) : null;
		if ( ! url || url.origin !== window.location.origin || ! /^https?:$/.test( url.protocol ) ) return null;
		element.setAttribute( 'src', url.href );
		for ( const key of [ 'alt', 'width', 'height' ] ) {
			const value = source.getAttribute( key );
			if ( value ) element.setAttribute( key, value );
		}
	}
	for ( const child of Array.from( source.childNodes ) ) {
		const clone = copy( doc, child );
		if ( clone ) element.append( clone );
	}
	return element;
}

export function mountSiteLayout( body: HTMLElement, html: string ) {
	const doc = body.ownerDocument;
	const template = doc.createElement( 'template' );
	template.innerHTML = html;
	const slots = template.content.querySelectorAll( '[data-sp-page-slot]' );
	if ( slots.length !== 1 ) return;
	const before: Node[] = [];
	const after: Node[] = [];
	const classes = new Set< string >( [ 'spacepress-app' ] );
	// Project the wrappers' classes onto the canvas. Moving React's title or
	// block list into a new parent would break selection, undo and unmounting.
	for ( let part: Element | null = slots[ 0 ]; part; part = part.parentElement ) {
		if ( part !== slots[ 0 ] ) part.classList.forEach( ( token ) => classes.add( token ) );
		for ( let node = part.previousSibling; node; node = node.previousSibling ) before.unshift( node );
		for ( let node = part.nextSibling; node; node = node.nextSibling ) after.push( node );
	}
	const added = Array.from( classes ).filter( ( token ) => ! body.classList.contains( token ) );
	body.classList.add( ...added );
	const surround = ( nodes: Node[] ) => {
		const group = doc.createElement( 'div' );
		group.setAttribute( 'data-sp-layout', '' );
		group.inert = true;
		group.style.display = 'contents';
		for ( const child of nodes ) {
			const clone = copy( doc, child );
			if ( clone ) group.append( clone );
		}
		return group;
	};
	const start = surround( before );
	const end = surround( after );
	body.prepend( start );
	body.append( end );
	return () => {
		start.remove();
		end.remove();
		body.classList.remove( ...added );
	};
}
