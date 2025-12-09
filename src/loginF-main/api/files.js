// api/files.js corrigé
import axios from 'axios';

const API_BASE_URL = 'https://admin-management-cd.onrender.com/api';
export const filesAPI = {
  uploadFile: async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await axios.post(
        `${API_BASE_URL}/files/`,
        formData,  // Note: utilisez /files/ au lieu de /files/upload/
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Upload file error:', error);
      return { 
        success: false, 
        message: 'Erreur de téléchargement' 
      };
    }
  },

  getFiles: async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/files/`);
      return response.data;
    } catch (error) {
      console.error('Get files error:', error);
      return { 
        success: false, 
        files: [],
        message: 'Erreur de chargement des fichiers'
      };
    }
  },

  // Méthode simulée pour le développement
  simulateUpload: async (file) => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Fichier téléchargé (simulation)',
          file: {
            id: Date.now(),
            name: file.name,
            size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
            uploadDate: new Date().toISOString().split('T')[0]
          }
        });
      }, 1000);
    });
  }
};