import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const eventApi = {
  getAll: (params) => api.get('/events', { params }),
  getFeatured: () => api.get('/events/featured'),
  getCategories: () => api.get('/events/categories'),
  getById: (id) => api.get(`/events/${id}`),
  getAllAdmin: () => api.get('/events/admin/all'),
  create: (data) => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  delete: (id) => api.delete(`/events/${id}`),
};

export const registrationApi = {
  register: (data) => api.post('/register', data),
  getAll: (params) => api.get('/registrations', { params }),
  delete: (id) => api.delete(`/registrations/${id}`),
  exportCsv: () =>
    api.get('/registrations/export', { responseType: 'blob' }),
};

export const adminApi = {
  login: (data) => api.post('/admin/login', data),
  getDashboard: () => api.get('/admin/dashboard'),
};

export default api;
