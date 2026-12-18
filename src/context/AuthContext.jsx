import React, { createContext, useCallback, useState } from 'react';
import { authService } from '../services/auth.service';
import { storageService } from '../services/storage.service';
import { signOutOfSso } from '../services/sso.service';
import { useInactivityTimeout, clearSessionExpiry } from '../hooks/useInactivityTimeout';
import { APPS } from '../utils/appHelper';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // The signed-in user is kept in localStorage, so a reload stays signed in
  const [user, setUser] = useState(authService.getCurrentUser);

  const login = async () => {
    const loggedInUser = await authService.login();
    clearSessionExpiry();
    setUser(loggedInUser);
    return loggedInUser;
  };

  // Signs out of the app, and of Microsoft too when SSO is on (the browser goes to the Microsoft sign-out page)
  const logout = useCallback(() => {
    signOutOfSso();
    authService.logout();
    clearSessionExpiry();
    setUser(null);
  }, []);

  // 30 minutes without activity: sign out; the Login page then says why
  const handleInactivityTimeout = useCallback(() => {
    storageService.set('signOutReason', 'sessionExpiredInactivity');
    logout();
  }, [logout]);
  useInactivityTimeout(Boolean(user), handleInactivityTimeout);

  // Roles from the backend: 'sysadmin' sees only the Admin panel, 'user' sees all three apps
  const isAdminUser = (target) => target?.role?.toLowerCase() === 'sysadmin';
  const isAdmin = () => isAdminUser(user);

  const hasAppAccess = () => Boolean(user) && !isAdmin();

  /** Admins land on Users; other users on the invoices of the first app (menu order). */
  const getDefaultRoute = (target = user) => {
    if (!target) return '/login';
    if (isAdminUser(target)) return '/settings/users';
    return `/app/${APPS[0].id}/invoices`;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin, hasAppAccess, getDefaultRoute }}>
      {children}
    </AuthContext.Provider>
  );
};
