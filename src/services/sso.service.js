import { PublicClientApplication, InteractionRequiredAuthError } from '@azure/msal-browser';
import { msalConfig, loginRequest, tokenRequest, isMsalConfigured } from './msalConfig';

// Created by initializeSso; stays null while SSO isn't configured
let msalInstance = null;

const logTokens = (tokenResult) => {
  console.log('[SSO] Access token:', tokenResult.accessToken);
  console.log('[SSO] ID token:', tokenResult.idToken);
  console.log('[SSO] Token expires on:', tokenResult.expiresOn);
  console.log('[SSO] Scopes:', tokenResult.scopes);
  console.log('[SSO] Account:', tokenResult.account);
  console.log('[SSO] ID token claims:', tokenResult.idTokenClaims);
};

/**
 * Runs once when the app starts, before rendering. Never redirects: it only reads the response
 * when the browser comes back from the Microsoft sign-in page, and logs its tokens.
 */
export const initializeSso = async () => {
  if (!isMsalConfigured) return;

  msalInstance = new PublicClientApplication(msalConfig);
  await msalInstance.initialize();

  const redirectResult = await msalInstance.handleRedirectPromise();
  if (redirectResult) {
    msalInstance.setActiveAccount(redirectResult.account);
    logTokens(redirectResult);
  }
};

/**
 * Called when the user presses Login. With an existing Microsoft session (MSAL cache in localStorage)
 * it logs the tokens and returns true. Otherwise it goes to the Microsoft sign-in page and returns false.
 * Returns true when SSO isn't configured, so the normal login goes ahead.
 */
export const signInWithSso = async () => {
  if (!msalInstance) return true;

  const account = msalInstance.getActiveAccount() || msalInstance.getAllAccounts()[0];
  if (!account) {
    await msalInstance.loginRedirect(loginRequest);
    return false;
  }

  try {
    logTokens(await msalInstance.acquireTokenSilent({ ...tokenRequest, account }));
    return true;
  } catch (error) {
    // Consent, MFA or an expired session: the user has to sign in on the Microsoft page again
    if (error instanceof InteractionRequiredAuthError) {
      await msalInstance.acquireTokenRedirect({ ...tokenRequest, account });
      return false;
    }
    throw error;
  }
};
