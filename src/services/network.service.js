import axios from 'axios';
import { storageService } from './storage.service';

export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 5000,
});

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
