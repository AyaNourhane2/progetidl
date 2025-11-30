import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentService } from '../../services/studentService';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('🔄 Loading students from Render backend...');
      
      const response = await studentService.getAllStudents();
      console.log('✅ Students from Render:', response.data);
      
      setStudents(response.data || []);
    } catch (err) {
      console.error('❌ Error loading students:', err);
      setError(`Cannot connect to Render backend: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentService.deleteStudent(id);
        setStudents(students.filter(student => student.id !== id));
      } catch (err) {
        setError('Error deleting student');
        console.error('Error deleting student:', err);
      }
    }
  };

  const filteredStudents = students.filter(student => 
    student.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.university?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getUniversityName = (student) => {
    if (student.university) {
      return student.university.name || student.universityName || 'Unknown University';
    }
    return 'No University';
  };

  if (loading) {
    return (
      <div className="student-container">
        <div className="student-content">
          <div className="loading-spinner">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <span className="ms-2">Loading students from Render...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="student-container">
      <div className="student-content student-fade-in">
        <div className="student-main-header">
          <h1 className="student-main-title">Students Management</h1>
          <div className="student-main-actions">
            <Link to="/students/new" className="btn-student-primary">
              <span>+</span> ADD NEW STUDENT
            </Link>
            <Link to="/students/search" className="btn-student-info">
              🔍 ADVANCED SEARCH
            </Link>
          </div>
        </div>

        <div className="student-main-card">
          <div className="student-card-header">
            <div className="header-content">
              <h2 className="student-card-title">
                {filteredStudents.length} student(s) found
              </h2>
              <div className="search-box">
                <input
                  type="text"
                  className="form-control-student search-input"
                  placeholder="Search students by name, email, or university..."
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
                <button onClick={loadStudents} className="btn-retry">
                  🔄 Retry
                </button>
              </div>
            )}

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
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map(student => (
                      <tr key={student.id}>
                        <td>
                          <span className="student-id">#{student.id}</span>
                        </td>
                        <td>
                          <strong>{student.firstName}</strong>
                        </td>
                        <td>
                          <strong>{student.lastName}</strong>
                        </td>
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
                            <button
                              onClick={() => handleDelete(student.id)}
                              className="btn-action btn-delete"
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        <div className="student-empty-state">
                          <div className="student-empty-icon">📊</div>
                          <div className="student-empty-title">
                            {searchTerm ? 'No students found' : 'No students in database'}
                          </div>
                          <div className="student-empty-text">
                            {searchTerm 
                              ? `No students match "${searchTerm}". Try different search terms.`
                              : 'Get started by adding your first student to the system.'
                            }
                          </div>
                          <div className="empty-state-actions">
                            <Link to="/students/new" className="btn-student-primary">
                              ADD FIRST STUDENT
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

            {filteredStudents.length > 0 && (
              <div className="table-footer">
                <div className="table-info">
                  Showing {filteredStudents.length} of {students.length} students
                  {searchTerm && ` for "${searchTerm}"`}
                </div>
                <div className="table-actions">
                  <button onClick={loadStudents} className="btn-student-secondary btn-sm">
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

export default StudentList;