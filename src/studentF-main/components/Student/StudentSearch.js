import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentService } from '../../services/studentService';

const StudentSearch = () => {
  const [searchParams, setSearchParams] = useState({
    firstName: '',
    lastName: '',
    email: '',
    universityName: ''
  });
  const [students, setStudents] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchType, setSearchType] = useState('all');
  const [searchError, setSearchError] = useState('');

  useEffect(() => {
    loadAllStudents();
  }, []);

  const loadAllStudents = async () => {
    try {
      const response = await studentService.getAllStudents();
      setAllStudents(response.data || []);
    } catch (err) {
      console.error('Error loading students:', err);
      setAllStudents([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearchTypeChange = (type) => {
    setSearchType(type);
    setSearchError('');
    if (type === 'name') {
      setSearchParams(prev => ({ ...prev, email: '', universityName: '' }));
    } else if (type === 'email') {
      setSearchParams(prev => ({ ...prev, firstName: '', lastName: '', universityName: '' }));
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setHasSearched(true);
    setSearchError('');
    
    try {
      const params = {};
      
      if (searchType === 'all') {
        Object.keys(searchParams).forEach(key => {
          if (searchParams[key].trim() !== '') {
            params[key] = searchParams[key].trim();
          }
        });
      } else if (searchType === 'name') {
        if (searchParams.firstName.trim()) params.firstName = searchParams.firstName.trim();
        if (searchParams.lastName.trim()) params.lastName = searchParams.lastName.trim();
      } else if (searchType === 'email') {
        if (searchParams.email.trim()) params.email = searchParams.email.trim();
      }

      let results = [];

      if (Object.keys(params).length === 0) {
        results = allStudents;
      } else {
        try {
          const response = await studentService.searchStudents(params);
          results = response.data || [];
        } catch (searchError) {
          // Fallback: filtrer côté client
          results = allStudents.filter(student => {
            const studentFirstName = (student.firstName || '').toLowerCase();
            const studentLastName = (student.lastName || '').toLowerCase();
            const studentEmail = (student.email || '').toLowerCase();
            const studentUniversityName = (student.university?.name || '').toLowerCase();

            const searchFirstName = (params.firstName || '').toLowerCase();
            const searchLastName = (params.lastName || '').toLowerCase();
            const searchEmail = (params.email || '').toLowerCase();
            const searchUniversity = (params.universityName || '').toLowerCase();

            const matchesFirstName = !params.firstName || studentFirstName.includes(searchFirstName);
            const matchesLastName = !params.lastName || studentLastName.includes(searchLastName);
            const matchesEmail = !params.email || studentEmail.includes(searchEmail);
            const matchesUniversity = !params.universityName || studentUniversityName.includes(searchUniversity);

            return matchesFirstName && matchesLastName && matchesEmail && matchesUniversity;
          });
        }
      }
      
      setStudents(results);
      
      if (results.length === 0) {
        if (Object.keys(params).length === 0) {
          setSearchError('No students found in the database.');
        } else {
          setSearchError('No students found matching your criteria. Try different search terms.');
        }
      }
      
    } catch (err) {
      console.error('Error searching students:', err);
      setSearchError('Search failed. Please try again.');
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchParams({
      firstName: '',
      lastName: '',
      email: '',
      universityName: ''
    });
    setStudents([]);
    setHasSearched(false);
    setSearchType('all');
    setSearchError('');
  };

  const isFormEmpty = Object.values(searchParams).every(value => value.trim() === '');
  
  const getUniversityName = (student) => {
    if (student.university) {
      return student.university.name || 'Unknown University';
    }
    return 'No University';
  };

  return (
    <div className="student-container">
      <div className="student-content student-fade-in">
        <div className="student-main-header">
          <h1 className="student-main-title">Advanced Student Search</h1>
          <div className="student-main-actions">
            <Link to="/students" className="btn-student-secondary">
              ← BACK TO LIST
            </Link>
            <Link to="/students/new" className="btn-student-primary">
              + ADD NEW STUDENT
            </Link>
          </div>
        </div>

        <div className="student-main-card">
          <div className="student-card-header">
            <h2 className="student-card-title">Search Criteria</h2>
            <div className="card-subtitle">
              Choose search type and fill in the fields to find students
            </div>
          </div>

          <div className="student-card-body">
            {/* Type de recherche */}
            <div className="search-type-selector" style={{ marginBottom: '30px' }}>
              <h3 style={{ color: 'white', marginBottom: '15px', fontSize: '1.1rem' }}>
                🔍 Search Type
              </h3>
              <div className="search-type-buttons" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`search-type-btn ${searchType === 'all' ? 'active' : ''}`}
                  onClick={() => handleSearchTypeChange('all')}
                >
                  🌟 All Fields
                </button>
                <button
                  type="button"
                  className={`search-type-btn ${searchType === 'name' ? 'active' : ''}`}
                  onClick={() => handleSearchTypeChange('name')}
                >
                  👤 Name Search
                </button>
                <button
                  type="button"
                  className={`search-type-btn ${searchType === 'email' ? 'active' : ''}`}
                  onClick={() => handleSearchTypeChange('email')}
                >
                  📧 Email Search
                </button>
              </div>
            </div>

            <form onSubmit={handleSearch}>
              <div className="search-form-grid">
                {/* First Name */}
                {(searchType === 'all' || searchType === 'name') && (
                  <div className="form-group-student">
                    <label className="form-label-student">First Name</label>
                    <input
                      type="text"
                      className="form-control-student"
                      name="firstName"
                      value={searchParams.firstName}
                      onChange={handleChange}
                      placeholder="Enter first name"
                    />
                  </div>
                )}
                
                {/* Last Name */}
                {(searchType === 'all' || searchType === 'name') && (
                  <div className="form-group-student">
                    <label className="form-label-student">Last Name</label>
                    <input
                      type="text"
                      className="form-control-student"
                      name="lastName"
                      value={searchParams.lastName}
                      onChange={handleChange}
                      placeholder="Enter last name"
                    />
                  </div>
                )}
                
                {/* Email */}
                {(searchType === 'all' || searchType === 'email') && (
                  <div className="form-group-student">
                    <label className="form-label-student">Email Address</label>
                    <input
                      type="email"
                      className="form-control-student"
                      name="email"
                      value={searchParams.email}
                      onChange={handleChange}
                      placeholder="Enter email address"
                    />
                  </div>
                )}
                
                {/* University Name */}
                {searchType === 'all' && (
                  <div className="form-group-student">
                    <label className="form-label-student">University Name</label>
                    <input
                      type="text"
                      className="form-control-student"
                      name="universityName"
                      value={searchParams.universityName}
                      onChange={handleChange}
                      placeholder="Enter university name"
                    />
                  </div>
                )}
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
                      Searching...
                    </>
                  ) : (
                    `🔍 SEARCH ${searchType.toUpperCase()}`
                  )}
                </button>
                <button 
                  type="button" 
                  className="btn-student-secondary" 
                  onClick={clearSearch}
                  disabled={loading}
                >
                  🗑️ CLEAR
                </button>
                {isFormEmpty && searchType === 'all' && (
                  <button 
                    type="button" 
                    className="btn-student-info"
                    onClick={handleSearch}
                    disabled={loading}
                  >
                    📋 SHOW ALL STUDENTS
                  </button>
                )}
              </div>
            </form>

            {/* Results Section */}
            {hasSearched && (
              <div className="search-results-section">
                <div className="results-header">
                  <h3 className="results-title">
                    Search Results 
                    {students.length > 0 && (
                      <span className="results-count"> ({students.length} students found)</span>
                    )}
                  </h3>
                </div>

                {searchError && (
                  <div className="student-error" style={{marginBottom: '20px'}}>
                    <strong>⚠️ {searchError}</strong>
                  </div>
                )}

                {students.length > 0 ? (
                  <div className="student-table-container">
                    <table className="student-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>FIRST NAME</th>
                          <th>LAST NAME</th>
                          <th>EMAIL</th>
                          <th>UNIVERSITY</th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map(student => (
                          <tr key={student.id}>
                            <td>#{student.id}</td>
                            <td><strong>{student.firstName}</strong></td>
                            <td><strong>{student.lastName}</strong></td>
                            <td>{student.email}</td>
                            <td>
                              {student.university ? (
                                <span className="university-badge">
                                  🏛️ {getUniversityName(student)}
                                </span>
                              ) : (
                                <span className="no-university">No University</span>
                              )}
                            </td>
                            <td>
                              <div className="student-actions">
                                <Link 
                                  to={`/students/edit/${student.id}`} 
                                  className="btn-action btn-edit"
                                >
                                  ✏️ Edit
                                </Link>
                                <Link 
                                  to="/students" 
                                  className="btn-action btn-view"
                                >
                                  👁️ View
                                </Link>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  !loading && (
                    <div className="student-empty-state">
                      <div className="student-empty-icon">🔍</div>
                      <div className="student-empty-title">No students found</div>
                      <div className="student-empty-text">
                        Try different search criteria or add new students to the database.
                      </div>
                    </div>
                  )
                )}
              </div>
            )}

            {/* Initial state */}
            {!hasSearched && (
              <div className="search-initial-state">
                <div className="initial-state-icon">🔍</div>
                <div className="initial-state-title">Ready to Search</div>
                <div className="initial-state-text">
                  Enter search criteria above to find students
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentSearch;