import axios from 'axios';

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle specific error codes if needed
    if (error.response && error.response.status === 401) {
      console.log('Unauthorized request, logging out...');
      localStorage.removeItem('user');
      // The AuthContext's logout function will handle redirection
    }
    return Promise.reject(error);
  }
);

export default api;
