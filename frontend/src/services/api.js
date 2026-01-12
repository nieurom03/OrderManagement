import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile')
};

// Users API
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (userData) => api.post('/users', userData),
  update: (id, userData) => api.put(`/users/${id}`, userData),
  delete: (id) => api.delete(`/users/${id}`)
};

// Shippers API
export const shippersAPI = {
  getAll: () => api.get('/shippers'),
  getById: (id) => api.get(`/shippers/${id}`),
  create: (shipperData) => api.post('/shippers', shipperData),
  update: (id, shipperData) => api.put(`/shippers/${id}`, shipperData),
  updateLocation: (id, location) => api.put(`/shippers/${id}/location`, location),
  delete: (id) => api.delete(`/shippers/${id}`)
};

// Orders API
export const ordersAPI = {
  getAll: (params) => api.get('/orders', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  create: (orderData) => api.post('/orders', orderData),
  update: (id, orderData) => api.put(`/orders/${id}`, orderData),
  assignShipper: (id, shipperId) => api.put(`/orders/${id}/assign`, { shipperId }),
  delete: (id) => api.delete(`/orders/${id}`)
};

// Routes API
export const routesAPI = {
  getAll: (params) => api.get('/routes', { params }),
  getById: (id) => api.get(`/routes/${id}`),
  create: (routeData) => api.post('/routes', routeData),
  addWaypoint: (id, waypoint) => api.post(`/routes/${id}/waypoint`, waypoint),
  complete: (id, data) => api.put(`/routes/${id}/complete`, data),
  delete: (id) => api.delete(`/routes/${id}`)
};

// Menu API
export const menuAPI = {
  get: () => api.get('/menu')
};

export default api;

