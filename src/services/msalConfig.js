import { getEnvVar } from '../utils/checkEnv.utils';

// Microsoft Entra ID (Azure AD) settings for SSO. All values come from the VITE_MSAL_* variables in .env.
const clientId = getEnvVar('VITE_MSAL_CLIENT_ID');
const tenantId = getEnvVar('VITE_MSAL_TENANT_ID');

export const msalConfig = {
  auth: {
    clientId,
    authority: `https://login.microsoftonline.com/${tenantId}`,
    redirectUri: getEnvVar('VITE_MSAL_REDIRECT_URI', window.location.origin),
    postLogoutRedirectUri: getEnvVar('VITE_MSAL_POST_LOGOUT_REDIRECT_URI', window.location.origin),
  },
  // localStorage keeps the sign-in across tabs and browser restarts
  cache: { cacheLocation: 'localStorage' },
};

// Scopes asked for at sign-in: the id token (who the user is) and a token for Microsoft Graph
export const loginRequest = {
  scopes: ['User.Read', 'openid', 'profile', 'email', 'offline_access'],
};

// Scope of the access token for the backend API; until it is set, User.Read is used
const apiScope = getEnvVar('VITE_MSAL_API_SCOPE');
export const tokenRequest = {
  scopes: apiScope ? [apiScope] : ['User.Read'],
};

// SSO runs only once the client and tenant IDs are set
export const isMsalConfigured = Boolean(clientId && tenantId);
