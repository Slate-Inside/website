/** Links to the Slate account sign-in of this site; safe for server and client components. */
export const signInHref = (back: string) => "/api/site/auth/start?return=" + encodeURIComponent(back);
export const SIGN_UP = "https://account.slateos.invalid/signup?next=/account";
