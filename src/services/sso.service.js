import { PublicClientApplication, InteractionRequiredAuthError } from '@azure/msal-browser';
import { msalConfig, loginRequest, tokenRequest, isMsalConfigured } from './msalConfig';

// Created by initializeSso; stays null while SSO isn't configured
let msalInstance = null;
// True for one Login page visit after the browser comes back from the Microsoft sign-in page
let hasReturnedFromSignIn = false;
// Set while the browser is on its way to the Microsoft sign-out page
let isSigningOut = false;

const getAccount = () => msalInstance.getActiveAccount() || msalInstance.getAllAccounts()[0] || null;

/**
 * Runs once when the app starts, before rendering. Never redirects: it only reads the response
 * when the browser comes back from the Microsoft sign-in page.
 */
export const initializeSso = async () => {
  if (!isMsalConfigured) return;

  msalInstance = new PublicClientApplication(msalConfig);
  await msalInstance.initialize();

  const redirectResult = await msalInstance.handleRedirectPromise();
  if (redirectResult) {
    msalInstance.setActiveAccount(redirectResult.account);
    hasReturnedFromSignIn = true;
  }
};

/** True once, right after the Microsoft sign-in page sent the browser back, so the Login page can carry on by itself. */
export const consumeSsoSignInReturn = () => {
  const hasReturned = hasReturnedFromSignIn;
  hasReturnedFromSignIn = false;
  return hasReturned;
};

/**
 * Called when the user presses Login. Returns true when there is a Microsoft session (or SSO isn't
 * configured), so the app login can go ahead. Otherwise it goes to the Microsoft sign-in page and returns false.
 */
export const signInWithSso = async () => {
  if (!msalInstance || getAccount()) return true;
  await msalInstance.loginRedirect(loginRequest);
  return false;
};

/**
 * Access token for the backend API: from the MSAL cache, silently refreshed when expired.
 * Null without a Microsoft session. When Microsoft needs the user again (consent, MFA, expired session)
 * it goes to the Microsoft sign-in page, so the request waits until the browser leaves.
 */
export const getAccessToken = async () => {
  const account = msalInstance && getAccount();
  if (!account) return null;

  try {
    const tokenResult = await msalInstance.acquireTokenSilent({ ...tokenRequest, account });
    return tokenResult.accessToken;
  } catch (error) {
    if (error instanceof InteractionRequiredAuthError) {
      await msalInstance.acquireTokenRedirect({ ...tokenRequest, account });
    }
    throw error;
  }
};

/** Forgets the Microsoft session in this browser only (no redirect), so the next Login asks Microsoft again. */
export const clearSsoSession = async () => {
  if (!msalInstance) return;
  await msalInstance.clearCache({ account: getAccount() ?? undefined });
};

/** Signs out of Microsoft too: goes to the Microsoft sign-out page, which then sends the browser back to the app. */
export const signOutOfSso = () => {
  if (!msalInstance) return;
  isSigningOut = true;
  msalInstance.logoutRedirect({ account: getAccount() ?? undefined }).catch((error) => {
    isSigningOut = false;
    console.error('[SSO] Sign-out failed:', error);
  });
};

export const isSigningOutOfSso = () => isSigningOut;
