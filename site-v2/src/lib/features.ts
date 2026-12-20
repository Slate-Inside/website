// What the published site shows. GitHub Pages serves plain files: anything
// that needs the Python backend (/api/...) on the same address stays off
// until the site runs next to it again.

/** Reviews, sign in and the account button: they call /api/... */
export const SERVER_FEATURES = false;

/** Slate Community (community.slateinside.com) is still being built. */
export const COMMUNITY_OPEN = false;

/** Download and PC counts: off until SlateOS has numbers of its own. */
export const SHOW_STATS = false;
