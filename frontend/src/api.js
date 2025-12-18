import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
};

export const userAPI = {
  getAllUsers: () => api.get('/users'),
  getUserById: (id) => api.get(`/users/${id}`),
  updateUser: (id, data) => api.put(`/users/${id}`, data),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

export const admissionAPI = {
  submitAdmission: (data) => api.post('/admissions', data),
  getAdmissions: () => api.get('/admissions'),
  getAdmissionById: (id) => api.get(`/admissions/${id}`),
  updateAdmission: (id, data) => api.put(`/admissions/${id}`, data),
  deleteAdmission: (id) => api.delete(`/admissions/${id}`),
};

export const contactAPI = {
  submitContact: (data) => api.post('/contacts', data),
  getContacts: () => api.get('/contacts'),
  getContactById: (id) => api.get(`/contacts/${id}`),
  updateContact: (id, data) => api.put(`/contacts/${id}`, data),
  deleteContact: (id) => api.delete(`/contacts/${id}`),
};

export const academicAPI = {
  createAcademic: (data) => api.post('/academics', data),
  getAcademics: () => api.get('/academics'),
  getAcademicById: (id) => api.get(`/academics/${id}`),
  updateAcademic: (id, data) => api.put(`/academics/${id}`, data),
  deleteAcademic: (id) => api.delete(`/academics/${id}`),
};

export default api;
