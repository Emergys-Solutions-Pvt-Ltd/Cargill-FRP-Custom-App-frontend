import { apiClient } from './network.service';
import { storageService } from './storage.service';

export const authService = {
  /**
   * Loads the signed-in user's profile ({ userId, userName, email, role: 'user' | 'sysadmin' }) and keeps it;
   * throws the API's message on failure. Until Azure AD sign-in is added, the user is VITE_DEV_USER_EMAIL.
   */
  async login() {
    try {
      const response = await apiClient.post('/auth/verify-access');
      const user = response.data.data;
      storageService.set('user', user);
      return user;
    } catch (error) {
      throw error.response?.data?.message || 'Login failed';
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
