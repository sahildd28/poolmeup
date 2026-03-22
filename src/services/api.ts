import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT_MS } from '@constants/config';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json' },
});

// Attach auth token from SecureStore on every request
apiClient.interceptors.request.use(async (config) => {
  // In production: const token = await SecureStore.getItemAsync('auth_token');
  // if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      // In production: clear auth store and redirect to login
      console.warn('Unauthorized — clear token and redirect');
    }
    return Promise.reject(err);
  },
);
