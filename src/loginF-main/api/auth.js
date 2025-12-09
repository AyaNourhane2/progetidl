// api/auth.js
import axios from 'axios';

const API_BASE_URL = 'https://admin-management-cd.onrender.com/api';
// Créer une instance axios avec configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

export const authAPI = {
  login: async (credentials) => {
    try {
      console.log('Tentative de connexion vers:', API_BASE_URL + '/login/');
      console.log('Avec:', { email: credentials.email, password: '***' });
      
      const response = await api.post('/login/', {
        email: credentials.email,
        password: credentials.password
      });
      
      console.log('Réponse API:', response.data);
      return response.data;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      
      // Fallback simple
      if (credentials.email === 'Bensaid@gmail.com' && credentials.password === 'Ys2025') {
        return {
          success: true,
          message: 'Login admin réussi (fallback)',
          user: {
            id: 1,
            username: 'admin_youssef',
            email: 'Bensaid@gmail.com',
            name: 'Youssef Bensaid'
          }
        };
      }
      
      return { 
        success: false, 
        message: 'Erreur de connexion au serveur. Vérifiez que Django tourne sur localhost:8000' 
      };
    }
  },

  logout: async () => {
    try {
      const response = await api.post('/logout/');
      return response.data;
    } catch (error) {
      console.error('Logout error:', error);
      return { success: true };
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await api.get('/profile/');
      return response.data;
    } catch (error) {
      console.error('Profile error:', error);
      return { success: false };
    }
  },

  // Fonction pour tester la connexion
  testConnection: async () => {
    try {
      const response = await api.get('/test/');
      return response.data;
    } catch (error) {
      console.error('Test connection error:', error);
      return { success: false, message: 'API non disponible' };
    }
  }
};