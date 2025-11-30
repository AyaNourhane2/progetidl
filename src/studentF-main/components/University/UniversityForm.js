import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { universityService } from '../../services/universityService';

const UniversityForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    location: '',
    establishedYear: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState('');
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    const loadUniversityData = async () => {
      if (isEdit) {
        try {
          setPageLoading(true);
          const response = await universityService.getUniversityById(id);
          const university = response.data;
          
          setFormData({
            name: university.name || '',
            location: university.location || '',
            establishedYear: university.establishedYear || '',
            description: university.description || ''
          });
        } catch (err) {
          setError('Error loading university data');
          console.error('Error loading university:', err);
        } finally {
          setPageLoading(false);
        }
      } else {
        setPageLoading(false);
      }
    };

    loadUniversityData();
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

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'University name is required';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'University name must be at least 2 characters long';
    }

    if (formData.establishedYear) {
      const year = parseInt(formData.establishedYear);
      const currentYear = new Date().getFullYear();
      if (year < 1000 || year > currentYear) {
        errors.establishedYear = 'Please enter a valid establishment year';
      }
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
      const universityData = {
        name: formData.name.trim(),
        location: formData.location.trim() || null,
        establishedYear: formData.establishedYear ? parseInt(formData.establishedYear) : null,
        description: formData.description.trim() || null
      };

      console.log('Sending university data:', universityData);

      if (isEdit) {
        await universityService.updateUniversity(id, universityData);
      } else {
        await universityService.createUniversity(universityData);
      }
      
      navigate('/universities');
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Error saving university';
      setError(errorMessage);
      console.error('Error saving university:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/universities');
  };

  if (pageLoading) {
    return (
      <div className="student-container">
        <div className="student-content">
          <div className="loading-spinner">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span className="ms-2">Loading university data...</span>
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
            {isEdit ? 'Edit University' : 'Create New University'}
          </h1>
        </div>

        <div className="student-main-card">
          <div className="student-card-header">
            <h2 className="student-card-title">University Information</h2>
          </div>
          <div className="student-card-body">
            {error && (
              <div className="student-error">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit}>
              <div className="search-form-grid" style={{gridTemplateColumns: '1fr'}}>
                <div className="form-group-student">
                  <label className="form-label-student">University Name *</label>
                  <input
                    type="text"
                    className={`form-control-student ${formErrors.name ? 'error' : ''}`}
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter university name (e.g., Harvard University)"
                    disabled={loading}
                  />
                  {formErrors.name && (
                    <div className="form-error">{formErrors.name}</div>
                  )}
                </div>

                <div className="form-group-student">
                  <label className="form-label-student">Location</label>
                  <input
                    type="text"
                    className="form-control-student"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter location (e.g., Cambridge, Massachusetts)"
                    disabled={loading}
                  />
                </div>

                <div className="form-group-student">
                  <label className="form-label-student">Established Year</label>
                  <input
                    type="number"
                    className={`form-control-student ${formErrors.establishedYear ? 'error' : ''}`}
                    name="establishedYear"
                    value={formData.establishedYear}
                    onChange={handleChange}
                    placeholder="Enter establishment year (e.g., 1636)"
                    min="1000"
                    max={new Date().getFullYear()}
                    disabled={loading}
                  />
                  {formErrors.establishedYear && (
                    <div className="form-error">{formErrors.establishedYear}</div>
                  )}
                </div>

                <div className="form-group-student">
                  <label className="form-label-student">Description</label>
                  <textarea
                    className="form-control-student"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter a brief description of the university..."
                    rows="4"
                    disabled={loading}
                  />
                </div>
              </div>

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
                    isEdit ? 'UPDATE UNIVERSITY' : 'CREATE UNIVERSITY'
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversityForm;