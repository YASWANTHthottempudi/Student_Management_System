import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentTable from '../components/StudentTable';
import studentService from '../services/studentService';
import './StudentList.css';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Fetch students on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await studentService.getAllStudents();
      setStudents(data);
    } catch (err) {
      setError('Failed to fetch students. Please try again.');
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  // Search functionality
  const handleSearch = async () => {
    if (!searchName.trim()) {
      fetchStudents();
      return;
    }

    try {
      setLoading(true);
      setError('');
      const data = await studentService.searchStudentsByName(searchName);
      setStudents(data);
      setFilterDepartment(''); // Clear department filter when searching
    } catch (err) {
      setError('Failed to search students. Please try again.');
      console.error('Error searching students:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter functionality
  const handleFilter = async () => {
    if (!filterDepartment.trim()) {
      fetchStudents();
      return;
    }

    try {
      setLoading(true);
      setError('');
      const data = await studentService.filterStudentsByDepartment(filterDepartment);
      setStudents(data);
      setSearchName(''); // Clear search when filtering
    } catch (err) {
      setError('Failed to filter students. Please try again.');
      console.error('Error filtering students:', err);
    } finally {
      setLoading(false);
    }
  };

  // Clear filters
  const handleClearFilters = () => {
    setSearchName('');
    setFilterDepartment('');
    fetchStudents();
  };

  // Edit handler
  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  // Delete handler
  const handleDelete = async (id) => {
    try {
      await studentService.deleteStudent(id);
      // Refresh the list after deletion
      fetchStudents();
    } catch (err) {
      setError('Failed to delete student. Please try again.');
      console.error('Error deleting student:', err);
    }
  };

  // Get unique departments for filter dropdown
  const uniqueDepartments = [...new Set(students.map(s => s.department))].sort();

  return (
    <div className="student-list">
      <h1>Student Management System</h1>

      {/* Search and Filter Section */}
      <div className="search-filter-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch} className="btn-search">
            Search
          </button>
        </div>

        <div className="filter-box">
          <select
            value={filterDepartment}
            onChange={(e) => {
              setFilterDepartment(e.target.value);
              if (e.target.value) {
                handleFilter();
              } else {
                fetchStudents();
              }
            }}
          >
            <option value="">All Departments</option>
            {uniqueDepartments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <button onClick={handleClearFilters} className="btn-clear">
          Clear Filters
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="loading">Loading students...</div>
      ) : (
        <>
          <div className="student-count">
            <strong>{students.length}</strong> student(s) found
          </div>
          <StudentTable 
            students={students} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        </>
      )}
    </div>
  );
};

export default StudentList;
