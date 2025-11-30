import { renderApi } from '../services/apiConfig';

export const universityService = {
  getAllUniversities: () => renderApi.get('/api/universities'),
  getUniversityById: (id) => renderApi.get(`/api/universities/${id}`),
  createUniversity: (university) => renderApi.post('/api/universities', university),
  updateUniversity: (id, university) => renderApi.put(`/api/universities/${id}`, university),
  deleteUniversity: (id) => renderApi.delete(`/api/universities/${id}`),
  searchUniversities: (params) => renderApi.get('/api/universities/search', { params }),
};