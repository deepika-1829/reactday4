import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/';

const api = axios.create({ baseURL: BASE_URL });

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cms_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ──────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/UserApi/register', data),
  login: (data) => api.post('/UserApi/login', data),
  getProfile: () => api.get('/UserApi/profile'),
  updateProfile: (data) => api.put('/UserApi/UpdateProfile', data),
  changePassword: (data) => api.put('/UserApi/change-password', data),
  getNotifications: () => api.get('/UserApi/notifications'),
};
export default api;