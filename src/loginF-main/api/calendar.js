import axios from 'axios';

const API_BASE_URL = 'https://admin-management-cd.onrender.com/api';
export const calendarAPI = {
  getEvents: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/calendar/`);
      return response.data;
    } catch (error) {
      console.error('Calendar error:', error);
      return { success: false, events: [] };
    }
  },

  createEvent: async (eventData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/calendar/`, eventData);
      return response.data;
    } catch (error) {
      console.error('Create event error:', error);
      return { success: false, message: error.message };
    }
  }
};