import axios from 'axios';

const API_BASE_URL = 'https://admin-management-cd.onrender.com/api';
export const settingsAPI = {
  getSettings: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/settings/`);
      return response.data;
    } catch (error) {
      console.error('Settings error:', error);
      return { 
        success: false, 
        settings: { site_name: 'Admin System', theme: 'light', language: 'fr' } 
      };
    }
  },

  updateSettings: async (settingsData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/settings/`, settingsData);
      return response.data;
    } catch (error) {
      console.error('Update settings error:', error);
      return { success: false, message: error.message };
    }
  }
};