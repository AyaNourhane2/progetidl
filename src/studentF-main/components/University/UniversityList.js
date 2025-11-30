import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { universityService } from '../../services/universityService';

const UniversityList = () => {
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadUniversities();
  }, []);

  const loadUniversities = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('🔄 Loading universities from Render backend...');
      
      const response = await universityService.getAllUniversities();
      console.log('✅ Universities from Render:', response.data);
      
      // S'assurer que chaque université a un tableau students
      const universitiesWithStudents = (response.data || []).map(university => ({
        ...university,
        students: university.students || [],
        name: university.name || 'Unknown University',
        location: university.location || 'Location not specified'
      }));
      
      setUniversities(universitiesWithStudents);
    } catch (err) {
      console.error('❌ Error loading universities:', err);
      setError(`Cannot connect to Render backend: ${err.message}`);
      setUniversities([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this university?')) {
      try {
        await universityService.deleteUniversity(id);
        setUniversities(universities.filter(university => university.id !== id));
      } catch (err) {
        setError('Error deleting university');
        console.error('Error deleting university:', err);
      }
    }
  };

  const filteredUniversities = universities.filter(university => {
    if (!university) return false;
    
    const nameMatch = university.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const locationMatch = university.location?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return nameMatch || locationMatch;
  });

  const getStudentCount = (university) => {
    if (!university) return 0;
    return Array.isArray(university.students) ? university.students.length : 0;
  };

  const getUniversityName = (university) => {
    if (!university) return 'Unknown University';
    return university.name || 'Unknown University';
  };

  const getUniversityLocation = (university) => {
    if (!university) return 'Not specified';
    return university.location || 'Not specified';
  };

  if (loading) {
    return (
      <div className="student-container">
        <div className="student-content">
          <div className="loading-spinner">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span className="ms-2">Loading universities from Render...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="student-container">
      <div className="student-content student-fade-in">
        <div className="student-main-header">
          <h1 className="student-main-title">University Management</h1>
          <div className="student-main-actions">
            <Link to="/universities/new" className="btn-student-primary">
              <span>+</span> ADD NEW UNIVERSITY
            </Link>
            <Link to="/students" className="btn-student-secondary">
              👨‍🎓 MANAGE STUDENTS
            </Link>
          </div>
        </div>

        <div className="student-main-card">
          <div className="student-card-header">
            <div className="header-content">
              <h2 className="student-card-title">
                {filteredUniversities.length} university(s) found
              </h2>
              <div className="search-box">
                <input
                  type="text"
                  className="form-control-student search-input"
                  placeholder="Search universities by name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="student-card-body">
            {error && (
              <div className="student-error">
                <strong>Render Backend Error:</strong> {error}
                <button onClick={loadUniversities} className="btn-retry">
                  🔄 Retry
                </button>
              </div>
            )}

            <div className="student-table-container">
              <table className="student-table">
                <thead>
                  <tr>
                    <th>UNIVERSITY NAME</th>
                    <th>LOCATION</th>
                    <th>STUDENT COUNT</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUniversities.length > 0 ? (
                    filteredUniversities.map(university => (
                      <tr key={university.id}>
                        <td>
                          <div className="university-info">
                            <strong className="university-name">
                              {getUniversityName(university)}
                            </strong>
                            {university.establishedYear && (
                              <span className="established-year">
                                Est. {university.establishedYear}
                              </span>
                            )}
                          </div>
                        </td>
                        <td>
                          {getUniversityLocation(university) !== 'Not specified' ? (
                            <span className="location-badge">
                              📍 {getUniversityLocation(university)}
                            </span>
                          ) : (
                            <span className="no-location">Not specified</span>
                          )}
                        </td>
                        <td>
                          <span className="student-count-badge">
                            👨‍🎓 {getStudentCount(university)} students
                          </span>
                        </td>
                        <td>
                          <div className="student-actions">
                            <Link 
                              to={`/universities/edit/${university.id}`} 
                              className="btn-action btn-edit"
                              title="Edit university"
                            >
                              ✏️ Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(university.id)}
                              className="btn-action btn-delete"
                              title="Delete university"
                              disabled={getStudentCount(university) > 0}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                          {getStudentCount(university) > 0 && (
                            <div className="delete-warning">
                              Cannot delete - has {getStudentCount(university)} student(s)
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center py-4">
                        <div className="student-empty-state">
                          <div className="student-empty-icon">🏛️</div>
                          <div className="student-empty-title">
                            {searchTerm ? 'No universities found' : 'No universities available'}
                          </div>
                          <div className="student-empty-text">
                            {searchTerm 
                              ? `No universities match "${searchTerm}". Try different search terms.`
                              : 'Get started by adding your first university to the system.'
                            }
                          </div>
                          <div className="empty-state-actions">
                            <Link to="/universities/new" className="btn-student-primary">
                              ADD FIRST UNIVERSITY
                            </Link>
                            {searchTerm && (
                              <button 
                                onClick={() => setSearchTerm('')} 
                                className="btn-student-secondary"
                              >
                                CLEAR SEARCH
                              </button>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {filteredUniversities.length > 0 && (
              <div className="table-footer">
                <div className="table-info">
                  Showing {filteredUniversities.length} of {universities.length} universities
                  {searchTerm && ` for "${searchTerm}"`}
                </div>
                <div className="table-actions">
                  <button 
                    onClick={loadUniversities} 
                    className="btn-student-secondary btn-sm"
                  >
                    🔄 Refresh List
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UniversityList;