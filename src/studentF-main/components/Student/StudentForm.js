import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { studentService } from '../../services/studentService';
import { universityService } from '../../services/universityService';

const StudentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    universityId: ''
  });
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState('');
  const [formErrors, setFormErrors] = useState({});
  const [showUniversityDropdown, setShowUniversityDropdown] = useState(false);

  const isEdit = Boolean(id);

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setPageLoading(true);
        
        console.log('🔄 Loading universities for dropdown...');
        const universitiesResponse = await universityService.getAllUniversities();
        console.log('✅ Universities loaded:', universitiesResponse.data);
        setUniversities(universitiesResponse.data || []);

        if (isEdit) {
          console.log('🔄 Loading student data for editing...');
          const studentResponse = await studentService.getStudentById(id);
          const student = studentResponse.data;
          console.log('✅ Student data loaded:', student);
          
          setFormData({
            firstName: student.firstName || student.first_name || '',
            lastName: student.lastName || student.last_name || '',
            email: student.email || '',
            universityId: student.universityId || student.university_id || student.university?.id || ''
          });
        }
      } catch (err) {
        console.error('❌ Error loading initial data:', err);
        setError('Error loading data: ' + (err.message || 'Please check your connection'));
      } finally {
        setPageLoading(false);
      }
    };

    loadInitialData();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleUniversitySelect = (universityId) => {
    console.log('🎯 University selected:', universityId);
    setFormData(prev => ({
      ...prev,
      universityId: universityId
    }));
    setShowUniversityDropdown(false);
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.firstName.trim()) {
      errors.firstName = 'First name is required';
    } else if (formData.firstName.trim().length < 2) {
      errors.firstName = 'First name must be at least 2 characters long';
    }

    if (!formData.lastName.trim()) {
      errors.lastName = 'Last name is required';
    } else if (formData.lastName.trim().length < 2) {
      errors.lastName = 'Last name must be at least 2 characters long';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      errors.email = 'Invalid email format';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!validateForm()) {
    return;
  }

  setLoading(true);
  setError('');

  try {
    // FORMAT CORRECT POUR LE BACKEND
    const studentData = {
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      universityId: formData.universityId ? parseInt(formData.universityId) : null
    };

    console.log('📤 Sending student data to Render:', studentData);
    console.log('🎯 Selected University ID:', formData.universityId);

    let response;
    if (isEdit) {
      response = await studentService.updateStudent(id, studentData);
      console.log('✅ Student updated successfully');
    } else {
      response = await studentService.createStudent(studentData);
      console.log('✅ Student created successfully');
    }
    
    // Vérifier le résultat final
    console.log('📋 Final response data:', response.data);
    console.log('🏛️ University in response:', response.data.university);
    
    navigate('/students');
  } catch (err) {
    console.error('❌ Error saving student:', err);
    const errorMessage = err.response?.data?.message || err.message || 'Error saving student. Please try again.';
    setError(errorMessage);
  } finally {
    setLoading(false);
  }
};
  const handleCancel = () => {
    navigate('/students');
  };

  const selectedUniversity = universities.find(u => u.id == formData.universityId);

  if (pageLoading) {
    return (
      <div className="student-container">
        <div className="student-content">
          <div className="loading-spinner">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span className="ms-2">Loading form data...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="student-container">
      <div className="student-content student-fade-in">
        <div className="student-main-header">
          <h1 className="student-main-title">
            {isEdit ? 'Edit Student' : 'Create New Student'}
          </h1>
        </div>

        <div className="student-main-card">
          <div className="student-card-header">
            <h2 className="student-card-title">Student Information</h2>
          </div>
          <div className="student-card-body">
            {error && (
              <div className="student-error">
                <strong>Error:</strong> {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="search-form-grid" style={{gridTemplateColumns: '1fr'}}>
                {/* First Name */}
                <div className="form-group-student">
                  <label className="form-label-student">First Name *</label>
                  <input
                    type="text"
                    className={`form-control-student ${formErrors.firstName ? 'error' : ''}`}
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="Enter first name"
                    disabled={loading}
                  />
                  {formErrors.firstName && (
                    <div className="form-error">{formErrors.firstName}</div>
                  )}
                </div>

                {/* Last Name */}
                <div className="form-group-student">
                  <label className="form-label-student">Last Name *</label>
                  <input
                    type="text"
                    className={`form-control-student ${formErrors.lastName ? 'error' : ''}`}
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Enter last name"
                    disabled={loading}
                  />
                  {formErrors.lastName && (
                    <div className="form-error">{formErrors.lastName}</div>
                  )}
                </div>

                {/* Email */}
                <div className="form-group-student">
                  <label className="form-label-student">Email *</label>
                  <input
                    type="email"
                    className={`form-control-student ${formErrors.email ? 'error' : ''}`}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter email"
                    disabled={loading}
                  />
                  {formErrors.email && (
                    <div className="form-error">{formErrors.email}</div>
                  )}
                </div>

                {/* University Selection */}
                <div className="form-group-student">
                  <label className="form-label-student">University</label>
                  <div className="university-select-container">
                    <div 
                      className="university-select-trigger"
                      onClick={() => !loading && setShowUniversityDropdown(!showUniversityDropdown)}
                    >
                      {selectedUniversity ? (
                        <div className="selected-university">
                          <strong>{selectedUniversity.name}</strong>
                          {selectedUniversity.location && (
                            <span className="university-location"> - {selectedUniversity.location}</span>
                          )}
                        </div>
                      ) : (
                        <div className="select-placeholder">
                          {loading ? 'Loading universities...' : 'Select university...'}
                        </div>
                      )}
                      <span className="dropdown-arrow">▼</span>
                    </div>
                    
                    {showUniversityDropdown && !loading && (
                      <div className="university-dropdown">
                        <div className="dropdown-header">
                          <span>Select University</span>
                          <button 
                            type="button"
                            className="close-dropdown"
                            onClick={() => setShowUniversityDropdown(false)}
                          >
                            ×
                          </button>
                        </div>
                        <div className="dropdown-list">
                          {universities.length > 0 ? (
                            universities.map(university => (
                              <div
                                key={university.id}
                                className={`dropdown-item ${university.id == formData.universityId ? 'selected' : ''}`}
                                onClick={() => handleUniversitySelect(university.id)}
                              >
                                <div className="university-name">{university.name}</div>
                                {university.location && (
                                  <div className="university-location">{university.location}</div>
                                )}
                              </div>
                            ))
                          ) : (
                            <div className="dropdown-empty">
                              No universities available
                            </div>
                          )}
                        </div>
                        <div className="dropdown-footer">
                          <button 
                            type="button"
                            className="btn-create-university"
                            onClick={() => navigate('/universities/new')}
                          >
                            + CREATE NEW UNIVERSITY
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {formData.universityId && (
                    <div className="selected-university-info">
                      <button
                        type="button"
                        className="btn-clear-university"
                        onClick={() => setFormData(prev => ({ ...prev, universityId: '' }))}
                        disabled={loading}
                      >
                        ✕ Clear selection
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="search-actions">
                <button
                  type="submit"
                  className="btn-student-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="spinner-border spinner-border-sm me-2" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      {isEdit ? 'Updating...' : 'Creating...'}
                    </>
                  ) : (
                    isEdit ? 'UPDATE STUDENT' : 'CREATE STUDENT'
                  )}
                </button>
                <button
                  type="button"
                  className="btn-student-secondary"
                  onClick={handleCancel}
                  disabled={loading}
                >
                  CANCEL
                </button>
              </div>
            </form>

            {/* Debug Info */}
            <div style={{ marginTop: '20px', padding: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', fontSize: '0.8rem' }}>
              <strong>Debug Info:</strong><br />
              - Form Data: {JSON.stringify(formData)}<br />
              - Universities Loaded: {universities.length}<br />
              - Selected University: {selectedUniversity ? selectedUniversity.name : 'None'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentForm;