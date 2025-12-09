// api/profile.js corrigé
import axios from 'axios';

const API_BASE_URL = 'https://admin-management-cd.onrender.com/api';
export const profileAPI = {
  getProfile: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/profile/`);
      return response.data;
    } catch (error) {
      console.error('Profile error:', error);
      return { 
        success: false, 
        profile: { name: 'Admin', email: 'admin@system.com', role: 'Administrator' } 
      };
    }
  },

  // REMPLACER updateProfile par une fonction qui n'appelle pas l'API
  updateProfile: async (profileData) => {
    // Simuler la mise à jour puisque l'API n'a pas cette route
    console.log('Mise à jour du profil simulée:', profileData);
    return {
      success: true,
      message: 'Profil mis à jour (simulation)',
      profile: profileData
    };
  },

  // Fonction alternative si vous voulez vraiment sauvegarder
  saveProfileToLocal: async (profileData) => {
    try {
      // Sauvegarder dans localStorage comme solution temporaire
      localStorage.setItem('adminProfile', JSON.stringify(profileData));
      return {
        success: true,
        message: 'Profil sauvegardé localement'
      };
    } catch (error) {
      console.error('Save profile error:', error);
      return { success: false, message: error.message };
    }
  },

  loadProfileFromLocal: () => {
    try {
      const saved = localStorage.getItem('adminProfile');
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error('Load profile error:', error);
      return null;
    }
  }
};