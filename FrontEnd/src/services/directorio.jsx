import api from './api';

export const directorioService = {
  getMyContacts: async () => {
    const response = await api.get('/directorio/my-contacts');
    return response.data;
  },

  createContact: async (contactData) => {
    const response = await api.post('/directorio', contactData);
    return response.data;
  },

  updateContact: async (id, contactData) => {
    const response = await api.put(`/directorio/${id}`, contactData);
    return response.data;
  },

  deleteContact: async (id) => {
    const response = await api.delete(`/directorio/${id}`);
    return response.data;
  }
};
