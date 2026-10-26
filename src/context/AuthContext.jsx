import React, { createContext, useState } from 'react';
import { authService } from '../services/auth.service';
import { APPS } from '../utils/appHelper';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // The signed-in user is kept in localStorage, so a reload stays signed in
  const [user, setUser] = useState(authService.getCurrentUser);

  const login = async (username, password, isAD) => {
    const loggedInUser = await authService.login(username, password, isAD);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const isAdminUser = (target) => target?.role?.toLowerCase() === 'admin';
  const isAdmin = () => isAdminUser(user);

  const hasAppAccess = (appId) => isAdmin() || (user?.assignedApps ?? []).includes(appId);

  /** Admins land on Users; other users on the invoices of their first app (menu order). */
  const getDefaultRoute = (target = user) => {
    if (!target) return '/login';
    if (isAdminUser(target)) return '/settings/users';
    const app = APPS.find((a) => target.assignedApps?.includes(a.id));
    return app ? `/app/${app.id}/invoices` : '/login';
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin, hasAppAccess, getDefaultRoute }}>
      {children}
    </AuthContext.Provider>
  );
};
