import axios from 'axios';
import { storageService } from './storage.service';

export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 5000,
});

// Local UI work without a backend: VITE_USE_MOCK_API=true answers every call from sample data (src/mocks).
// Read straight from import.meta.env so that, when it's off, the mock code is left out of the build.
if (import.meta.env.VITE_USE_MOCK_API === 'true') {
  apiClient.defaults.adapter = async (config) => (await import('../mocks/mockApi')).mockAdapter(config);
}

// Send the signed-in user's token with every call
apiClient.interceptors.request.use((config) => {
  const token = storageService.get('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Expired or invalid token: sign out and go to the login page
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      storageService.remove('token');
      storageService.remove('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
