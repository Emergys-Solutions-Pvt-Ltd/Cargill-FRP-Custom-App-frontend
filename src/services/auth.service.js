import { apiClient } from './network.service';
import { storageService } from './storage.service';

export const authService = {
  /**
   * Loads the signed-in user's profile ({ userId, userName, email, role: 'user' | 'sysadmin', ... }) and keeps it;
   * throws the API's message (or the error itself when there is none) on failure.
   * With SSO the user is the one in the Microsoft access token; without it, VITE_DEV_USER_EMAIL.
   */
  async login() {
    try {
      // A 401 here is a denied login shown on the Login page, not an expired session
      const response = await apiClient.post('/auth/verify-access', null, { skipUnauthorizedRedirect: true });
      const user = response.data.data;
      storageService.set('user', user);
      return user;
    } catch (error) {
      throw error.response?.data?.message || error;
    }
  },

  logout() {
    storageService.remove('token');
    storageService.remove('user');
  },

  getCurrentUser() {
    return storageService.get('user');
  }
};
