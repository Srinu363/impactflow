import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://api.impactflow.com',
  timeout: Number.parseInt(process.env.REACT_APP_API_TIMEOUT || '10000', 10),
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor: attach token when available (SSR-safe)
api.interceptors.request.use(
  (config) => {
    try {
      if (typeof window !== 'undefined') {
        const token = window.localStorage.getItem('token');
        if (token) {
          config.headers = config.headers || {};
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (err) {
      // ignore localStorage errors
      // console.warn('Failed to attach auth token', err);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    try {
      if (error?.response?.status === 401 && typeof window !== 'undefined') {
        // remove token and redirect to login
        window.localStorage.removeItem('token');
        // use replace so user can't go back to protected route
        window.location.replace('/login');
      }
    } catch (err) {
      // ignore
    }
    return Promise.reject(error);
  }
);

export default api;
