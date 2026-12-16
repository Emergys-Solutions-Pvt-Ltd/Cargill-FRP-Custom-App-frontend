import axios from 'axios';
import { storageService } from './storage.service';
import { getEnvVar } from '../utils/checkEnv.utils';

// Local development only: without a token, the backend (AUTH_DEV_BYPASS=true) accepts this user's email instead
const devUserEmail = getEnvVar('VITE_DEV_USER_EMAIL');

export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 5000,
});

// Local UI work without a backend: VITE_USE_MOCK_API=true answers every call from sample data (src/mocks).
// Read straight from import.meta.env so that, when it's off, the mock code is left out of the build.
if (import.meta.env.VITE_USE_MOCK_API === 'true') {
  apiClient.defaults.adapter = async (config) => (await import('../mocks/mockApi')).mockAdapter(config);
}

// Send the signed-in user's token with every call (or the dev user's email when there is no token)
apiClient.interceptors.request.use((config) => {
  const token = storageService.get('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  else if (devUserEmail) config.headers['X-Dev-User-Email'] = devUserEmail;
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
