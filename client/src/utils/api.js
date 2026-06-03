import axios from 'axios';

const API = axios.create({
  baseURL: '/api'
});

// Add token to requests
API.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Recipe API calls
export const recipeAPI = {
  getAll: (params) => API.get('/recipes', { params }),
  getById: (id) => API.get(`/recipes/${id}`),
  create: (recipe) => API.post('/recipes', recipe),
  update: (id, recipe) => API.put(`/recipes/${id}`, recipe),
  delete: (id) => API.delete(`/recipes/${id}`),
  getRecommended: () => API.get('/recipes/recommend'),
  getFavorites: () => API.get('/recipes/favorites'),
  addToFavorites: (id) => API.post(`/recipes/${id}/favorite`),
  removeFromFavorites: (id) => API.delete(`/recipes/${id}/favorite`)
};

// Auth API calls
export const authAPI = {
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (data) => API.put('/auth/profile', data),
  getHealthMetrics: () => API.get('/auth/health-metrics')
};

export default API;
