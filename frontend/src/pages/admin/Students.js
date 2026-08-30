// Students.js - Admin view of all registered students with search
import React, { useState, useEffect } from 'react';
import { getAllStudents } from '../../services/registrationService';
import Spinner from '../../components/Spinner';
import { formatDate, getErrorMessage } from '../../utils/helpers';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchStudents();
    // eslint-disable-next-line
  }, [search, currentPage]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const params = { page: currentPage, limit: 10 };
      if (search) params.search = search;
      const data = await getAllStudents(params);
      setStudents(data.students);
      setTotalPages(data.totalPages);
      setTotal(data.total);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    setSearch(searchInput.trim());
  };

  return (
    <div className="container-fluid py-4 px-4">
      <h2 className="fw-bold mb-4">
        <i className="bi bi-people me-2 text-primary"></i>Registered Students
      </h2>

      {/* Search */}
      <form onSubmit={handleSearch} className="mb-4">
        <div className="input-group" style={{ maxWidth: '450px' }}>
          <input
            type="text"
            className="form-control"
            placeholder="Search by name, email or roll number..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button className="btn btn-primary" type="submit">
            <i className="bi bi-search"></i>
          </button>
          {search && (
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => { setSearch(''); setSearchInput(''); setCurrentPage(1); }}
            >
              Clear
            </button>
          )}
        </div>
      </form>

      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && (
        <p className="text-muted small mb-3">
          Showing {students.length} of {total} students
          {search && <> matching "<strong>{search}</strong>"</>}
        </p>
      )}

      {loading ? (
        <Spinner message="Loading students..." />
      ) : students.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-people display-3 text-muted"></i>
          <h5 className="mt-3 text-muted">No students found</h5>
        </div>
      ) : (
        <>
          <div className="card border-0 shadow">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Roll Number</th>
                      <th>Department</th>
                      <th>Phone</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, idx) => (
                      <tr key={student._id}>
                        <td className="text-muted">{(currentPage - 1) * 10 + idx + 1}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            {/* Avatar circle with initials */}
                            <div
                              className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold"
                              style={{ width: 36, height: 36, fontSize: 14 }}
                            >
                              {student.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="fw-semibold">{student.name}</span>
                          </div>
                        </td>
                        <td className="small">{student.email}</td>
                        <td>
                          {student.rollNumber ? (
                            <span className="badge bg-light text-dark border">{student.rollNumber}</span>
                          ) : (
                            <span className="text-muted">—</span>
                          )}
                        </td>
                        <td>{student.department || <span className="text-muted">—</span>}</td>
                        <td className="small">{student.phone || <span className="text-muted">—</span>}</td>
                        <td className="small text-muted">{formatDate(student.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="mt-4 d-flex justify-content-center">
              <ul className="pagination">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(p => p - 1)}>&laquo; Prev</button>
                </li>
                {[...Array(totalPages)].map((_, i) => (
                  <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
                  </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(p => p + 1)}>Next &raquo;</button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  );
};

export default Students;
