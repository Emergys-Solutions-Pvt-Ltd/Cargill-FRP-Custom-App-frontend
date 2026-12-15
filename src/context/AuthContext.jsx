import React, { createContext, useState } from 'react';
import { authService } from '../services/auth.service';
import { APPS } from '../utils/appHelper';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // The signed-in user is kept in localStorage, so a reload stays signed in
  const [user, setUser] = useState(authService.getCurrentUser);

  const login = async () => {
    const loggedInUser = await authService.login();
    setUser(loggedInUser);
    return loggedInUser;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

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
