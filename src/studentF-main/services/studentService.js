import { renderApi } from '../services/apiConfig';

export const studentService = {
  getAllStudents: () => renderApi.get('/api/students'),
  
  getStudentById: (id) => renderApi.get(`/api/students/${id}`),
  
  createStudent: async (student) => {
    // Nettoyer les données avant envoi
    const cleanedStudent = {
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      universityId: student.universityId || null
    };
    
    console.log('🚀 Creating student with data:', cleanedStudent);
    
    const response = await renderApi.post('/api/students', cleanedStudent);
    
    // 🔥 CORRECTION : Si l'université n'est pas dans la réponse, attendre et recharger
    if (cleanedStudent.universityId && (!response.data.university || response.data.university === null)) {
      console.log('🔄 University not in initial response, waiting and reloading student...');
      
      // Attendre 1 seconde pour laisser le backend traiter
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      try {
        // Recharger l'étudiant pour avoir l'université
        const reloadedResponse = await renderApi.get(`/api/students/${response.data.id}`);
        console.log('✅ Reloaded student with university:', reloadedResponse.data.university);
        return reloadedResponse;
      } catch (error) {
        console.error('❌ Error reloading student:', error);
        // Retourner la réponse originale si le rechargement échoue
        return response;
      }
    }
    
    return response;
  },
  
  updateStudent: async (id, student) => {
    const cleanedStudent = {
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      universityId: student.universityId || null
    };
    
    console.log('✏️ Updating student with data:', cleanedStudent);
    
    const response = await renderApi.put(`/api/students/${id}`, cleanedStudent);
    
    // Même logique de rechargement pour l'update
    if (cleanedStudent.universityId && (!response.data.university || response.data.university === null)) {
      console.log('🔄 University not in update response, reloading...');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      try {
        const reloadedResponse = await renderApi.get(`/api/students/${id}`);
        return reloadedResponse;
      } catch (error) {
        console.error('Error reloading student after update:', error);
        return response;
      }
    }
    
    return response;
  },
  
  deleteStudent: (id) => renderApi.delete(`/api/students/${id}`),
  
  searchStudents: (params) => renderApi.get('/api/students/search', { params })
};