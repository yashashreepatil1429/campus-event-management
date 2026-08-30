// eventService.js - API calls for events
import api from './api';

export const getEvents = async (params = {}) => {
  const response = await api.get('/events', { params });
  return response.data;
};

export const getEventById = async (id) => {
  const response = await api.get(`/events/${id}`);
  return response.data;
};

export const createEvent = async (eventData) => {
  const response = await api.post('/events', eventData);
  return response.data;
};

export const updateEvent = async (id, eventData) => {
  const response = await api.put(`/events/${id}`, eventData);
  return response.data;
};

export const deleteEvent = async (id) => {
  const response = await api.delete(`/events/${id}`);
  return response.data;
};

// Admin-specific
export const getAdminEvents = async (params = {}) => {
  const response = await api.get('/admin/events', { params });
  return response.data;
};

export const getEventRegistrations = async (eventId) => {
  const response = await api.get(`/admin/events/${eventId}/registrations`);
  return response.data;
};
