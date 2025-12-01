
import axios from 'axios'

// URL du backend déployé sur Render
const API_BASE_URL = 'https://courseproget-cdvf.onrender.com/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // Augmenté à 30 secondes pour Render
})

// Intercepteur pour les requêtes
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to: ${config.url}`)
    return config
  },
  (error) => {
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

// Intercepteur pour les réponses - MODIFIÉ POUR DEBUG
api.interceptors.response.use(
  (response) => {
    console.log('API Response received:', {
      status: response.status,
      data: response.data,
      headers: response.headers
    })
    return response
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message)
    
    if (error.response) {
      console.error('Status:', error.response.status)
      console.error('Data:', error.response.data)
      console.error('Headers:', error.response.headers)
    } else if (error.request) {
      console.error('No response received:', error.request)
    } else {
      console.error('Error:', error.message)
    }
    
    return Promise.reject(error)
  }
)

export const courseService = {
  getCourses: (params = {}) => api.get('/courses/', { params }),
  getCourse: (id) => api.get(`/courses/${id}/`),
  createCourse: (courseData) => api.post('/courses/', courseData),
  updateCourse: (id, courseData) => api.put(`/courses/${id}/`, courseData),
  deleteCourse: (id) => api.delete(`/courses/${id}/`)
}

export default api
