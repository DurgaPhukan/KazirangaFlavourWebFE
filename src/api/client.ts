import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT, STORAGE_KEYS } from '../constants';

export const http = axios.create({ baseURL: API_BASE_URL, timeout: API_TIMEOUT });

http.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  (r) => r,
  (error) => {
    const url: string = error.config?.url ?? '';
    if (error.response?.status === 401 && !url.startsWith('/auth/')) {
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      if (!window.location.pathname.startsWith('/login')) {
        window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
      }
    }
    return Promise.reject(error);
  },
);

// Kept for legacy imports
export const apiClient = {
  get: <T>(u: string, c = {}) => http.get<T>(u, c),
  post: <T>(u: string, d?: unknown, c = {}) => http.post<T>(u, d, c),
  put: <T>(u: string, d?: unknown, c = {}) => http.put<T>(u, d, c),
  patch: <T>(u: string, d?: unknown, c = {}) => http.patch<T>(u, d, c),
  delete: <T>(u: string, c = {}) => http.delete<T>(u, c),
};
