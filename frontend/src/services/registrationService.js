// registrationService.js - API calls for registrations
import api from './api';

export const registerForEvent = async (eventId) => {
  const response = await api.post(`/registrations/${eventId}`);
  return response.data;
};

export const cancelRegistration = async (registrationId) => {
  const response = await api.put(`/registrations/${registrationId}/cancel`);
  return response.data;
};

export const getMyRegistrations = async () => {
  const response = await api.get('/registrations/my');
  return response.data;
};

export const getDashboardStats = async () => {
  const response = await api.get('/admin/stats');
  return response.data;
};

export const getAllStudents = async (params = {}) => {
  const response = await api.get('/admin/students', { params });
  return response.data;
};
