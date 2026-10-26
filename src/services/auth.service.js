import { apiClient } from './network.service';
import { storageService } from './storage.service';

export const authService = {
  /** Signs in and keeps the token + user; throws the API's message on failure. */
  async login(username, password, isAD = false) {
    try {
      const { data: user } = await apiClient.post('/auth/login', { username, password, isAD });
      storageService.set('token', user.token);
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
