import axios from 'axios';

// VOTRE APPLICATION RENDER FRONTEND
const RENDER_BASE_URL = 'https://studentproget-cd.onrender.com';

console.log('🔗 Frontend Render URL:', RENDER_BASE_URL);

// Configuration Axios pour votre frontend Render
export const renderApi = axios.create({
  baseURL: RENDER_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Debug des requêtes
renderApi.interceptors.request.use(
  (config) => {
    console.log(`🚀 Render Frontend: ${config.method?.toUpperCase()} ${RENDER_BASE_URL}${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Debug des réponses
renderApi.interceptors.response.use(
  (response) => {
    console.log('✅ Render Frontend Success:', response.status);
    return response;
  },
  (error) => {
    console.error('❌ Render Frontend Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);