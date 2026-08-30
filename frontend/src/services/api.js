// api.js - Axios instance configured for our backend
// All API calls in the app go through this instance

import axios from 'axios';

// Base URL points to our Express backend
// The proxy in package.json handles this in development
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- Response Interceptor ---
// Automatically handles 401 (token expired) across the whole app
api.interceptors.response.use(
  (response) => response, // If success, just return the response
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — clear storage and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
