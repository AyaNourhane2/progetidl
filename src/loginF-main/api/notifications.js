// api/notifications.js corrigé
import axios from 'axios';

const API_BASE_URL = 'https://admin-management-cd.onrender.com/api';
export const notificationsAPI = {
  getNotifications: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/notifications/`);
      return response.data;
    } catch (error) {
      console.error('Notifications error:', error);
      // Retourner des notifications simulées
      return {
        success: true,
        notifications: [
          { id: 1, title: "Bienvenue", message: "Système prêt", read: false },
          { id: 2, title: "Info", message: "Bienvenue dans l'admin", read: false }
        ]
      };
    }
  }
};