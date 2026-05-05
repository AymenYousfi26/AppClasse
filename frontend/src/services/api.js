import axios from 'axios';

// En local      → proxy Vite redirige /api vers localhost:5000
// Sur Render    → VITE_API_URL pointe vers l'URL du backend Render
const BASE_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: BASE_URL,
});

// Ajouter le token JWT automatiquement à chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const profileService = {
  getMe: () => api.get('/api/profile/me').then((r) => r.data),
  updateMe: (data) => api.put('/api/profile/me', data).then((r) => r.data),
  uploadCV: (file) => {
    const form = new FormData();
    form.append('cv', file);
    return api.post('/api/profile/cv', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((r) => r.data);
  },
};

export const offresService = {
  getAll: (params) => api.get('/api/offres', { params }).then((r) => r.data),
  getById: (id) => api.get(`/api/offres/${id}`).then((r) => r.data),
};

export const candidaturesService = {
  getMes: () => api.get('/api/candidatures/mes').then((r) => r.data),
  postuler: (offreId, lettreMotivation) =>
    api.post('/api/candidatures', { offreId, lettreMotivation }).then((r) => r.data),
};