// ManageEvents.js - Admin page to list all events with edit/delete/view registrations
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAdminEvents, deleteEvent, getEventRegistrations } from '../../services/eventService';
import Spinner from '../../components/Spinner';
import { formatDate, getCategoryColor, getErrorMessage } from '../../utils/helpers';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Modal state for viewing registrations
  const [modalData, setModalData] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line
  }, [currentPage]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const data = await getAdminEvents({ page: currentPage, limit: 10 });
      setEvents(data.events);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) return;
    setDeletingId(id);
    try {
      await deleteEvent(id);
      setEvents(prev => prev.filter(e => e._id !== id));
    } catch (err) {
      alert(getErrorMessage(err));
    } finally {
      setDeletingId(null);
    }
  };

  const handleViewRegistrations = async (eventId, eventTitle) => {
    setModalLoading(true);
    setModalData({ title: eventTitle, registrations: [] });
    try {
      const data = await getEventRegistrations(eventId);
      setModalData({ title: eventTitle, registrations: data.registrations, count: data.count });
    } catch (err) {
      setModalData({ title: eventTitle, registrations: [], error: getErrorMessage(err) });
    } finally {
      setModalLoading(false);
    }
  };

  return (
    <div className="container-fluid py-4 px-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">
          <i className="bi bi-calendar-event me-2 text-primary"></i>Manage Events
        </h2>
        <Link to="/admin/events/new" className="btn btn-primary">
          <i className="bi bi-plus-lg me-2"></i>Create Event
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <Spinner message="Loading events..." />
      ) : events.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-calendar-x display-3 text-muted"></i>
          <h5 className="mt-3 text-muted">No events yet</h5>
          <Link to="/admin/events/new" className="btn btn-primary mt-3">
            Create First Event
          </Link>
        </div>
      ) : (
        <>
          <div className="card border-0 shadow">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Date</th>
                      <th>Venue</th>
                      <th>Seats</th>
                      <th>Status</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((event) => (
                      <tr key={event._id}>
                        <td>
                          <div className="fw-semibold">{event.title}</div>
                          <div className="text-muted small">by {event.createdBy?.name}</div>
                        </td>
                        <td>
                          <span className={`badge bg-${getCategoryColor(event.category)}`}>
                            {event.category}
                          </span>
                        </td>
                        <td className="small">{formatDate(event.date)}<br />{event.time}</td>
                        <td className="small">{event.venue}</td>
                        <td>
                          <span className={`badge ${event.availableSeats === 0 ? 'bg-danger' : 'bg-success'}`}>
                            {event.availableSeats}/{event.totalSeats}
                          </span>
                        </td>
                        <td>
                          {event.isActive ? (
                            <span className="badge bg-success">Active</span>
                          ) : (
                            <span className="badge bg-secondary">Inactive</span>
                          )}
                        </td>
                        <td>
                          <div className="d-flex gap-2 justify-content-center">
                            {/* View Registrations */}
                            <button
                              className="btn btn-sm btn-outline-info"
                              title="View Registrations"
                              onClick={() => handleViewRegistrations(event._id, event.title)}
                              data-bs-toggle="modal"
                              data-bs-target="#registrationsModal"
                            >
                              <i className="bi bi-people"></i>
                            </button>

                            {/* Edit */}
                            <Link
                              to={`/admin/events/edit/${event._id}`}
                              className="btn btn-sm btn-outline-primary"
                              title="Edit Event"
                            >
                              <i className="bi bi-pencil"></i>
                            </Link>

                            {/* Delete */}
                            <button
                              className="btn btn-sm btn-outline-danger"
                              title="Delete Event"
                              onClick={() => handleDelete(event._id)}
                              disabled={deletingId === event._id}
                            >
                              {deletingId === event._id ? (
                                <span className="spinner-border spinner-border-sm"></span>
                              ) : (
                                <i className="bi bi-trash"></i>
                              )}
                            </button>
                          </div>
                        </td>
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
                  <button className="page-link" onClick={() => setCurrentPage(p => p - 1)}>&laquo;</button>
                </li>
                {[...Array(totalPages)].map((_, i) => (
                  <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
                  </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(p => p + 1)}>&raquo;</button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}

      {/* Registrations Modal */}
      <div className="modal fade" id="registrationsModal" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                <i className="bi bi-people me-2"></i>
                Registrations — {modalData?.title}
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              {modalLoading ? (
                <Spinner message="Loading registrations..." />
              ) : modalData?.error ? (
                <div className="alert alert-danger">{modalData.error}</div>
              ) : modalData?.registrations?.length === 0 ? (
                <p className="text-muted text-center py-3">No students registered yet.</p>
              ) : (
                <>
                  <p className="text-muted mb-3">
                    <strong>{modalData?.count}</strong> student(s) registered
                  </p>
                  <div className="table-responsive">
                    <table className="table table-bordered table-sm">
                      <thead className="table-light">
                        <tr>
                          <th>#</th>
                          <th>Name</th>
                          <th>Roll No.</th>
                          <th>Department</th>
                          <th>Email</th>
                          <th>Phone</th>
                        </tr>
                      </thead>
                      <tbody>
                        {modalData?.registrations?.map((reg, i) => (
                          <tr key={reg._id}>
                            <td>{i + 1}</td>
                            <td>{reg.student?.name}</td>
                            <td>{reg.student?.rollNumber || '—'}</td>
                            <td>{reg.student?.department || '—'}</td>
                            <td>{reg.student?.email}</td>
                            <td>{reg.student?.phone || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageEvents;
