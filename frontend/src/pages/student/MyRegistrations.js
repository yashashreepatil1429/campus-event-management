// MyRegistrations.js - Student's registered events list with cancel option
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyRegistrations, cancelRegistration } from '../../services/registrationService';
import Spinner from '../../components/Spinner';
import { formatDate, getCategoryColor, isEventPast, getErrorMessage } from '../../utils/helpers';

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState(null); // Track which reg is being cancelled

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const data = await getMyRegistrations();
      setRegistrations(data.registrations);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (regId) => {
    if (!window.confirm('Are you sure you want to cancel this registration?')) return;

    setCancellingId(regId);
    try {
      await cancelRegistration(regId);
      // Update UI without refetching — just change the status in state
      setRegistrations(prev =>
        prev.map(r => r._id === regId ? { ...r, status: 'cancelled' } : r)
      );
    } catch (err) {
      alert(getErrorMessage(err));
    } finally {
      setCancellingId(null);
    }
  };

  // Separate active and cancelled registrations
  const activeRegs = registrations.filter(r => r.status === 'registered');
  const cancelledRegs = registrations.filter(r => r.status === 'cancelled');

  if (loading) return <div className="container py-5"><Spinner /></div>;

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">
        <i className="bi bi-bookmark-check me-2 text-primary"></i>
        My Registrations
      </h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {registrations.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-calendar-x display-3 text-muted"></i>
          <h5 className="mt-3 text-muted">No registrations yet</h5>
          <Link to="/events" className="btn btn-primary mt-3">
            Browse Events
          </Link>
        </div>
      ) : (
        <>
          {/* Summary badges */}
          <div className="d-flex gap-3 mb-4">
            <span className="badge bg-success fs-6 px-3 py-2">
              <i className="bi bi-check-circle me-1"></i>
              {activeRegs.length} Active
            </span>
            <span className="badge bg-secondary fs-6 px-3 py-2">
              <i className="bi bi-x-circle me-1"></i>
              {cancelledRegs.length} Cancelled
            </span>
          </div>

          {/* Active Registrations */}
          {activeRegs.length > 0 && (
            <div className="mb-5">
              <h5 className="text-success mb-3">
                <i className="bi bi-check-circle me-2"></i>Active Registrations
              </h5>
              <div className="row g-4">
                {activeRegs.map((reg) => (
                  <div key={reg._id} className="col-md-6">
                    <RegistrationCard
                      reg={reg}
                      onCancel={handleCancel}
                      cancellingId={cancellingId}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cancelled Registrations */}
          {cancelledRegs.length > 0 && (
            <div>
              <h5 className="text-secondary mb-3">
                <i className="bi bi-x-circle me-2"></i>Cancelled Registrations
              </h5>
              <div className="row g-4">
                {cancelledRegs.map((reg) => (
                  <div key={reg._id} className="col-md-6">
                    <RegistrationCard reg={reg} isCancelled />
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

// Sub-component for a single registration card
const RegistrationCard = ({ reg, onCancel, cancellingId, isCancelled }) => {
  const event = reg.event;
  if (!event) return null;

  const past = isEventPast(event.date);

  return (
    <div className={`card border-0 shadow-sm h-100 ${isCancelled ? 'opacity-75' : ''}`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <span className={`badge bg-${getCategoryColor(event.category)}`}>{event.category}</span>
          {isCancelled ? (
            <span className="badge bg-secondary">Cancelled</span>
          ) : past ? (
            <span className="badge bg-dark">Past</span>
          ) : (
            <span className="badge bg-success">Registered</span>
          )}
        </div>

        <h5 className="card-title">{event.title}</h5>

        <ul className="list-unstyled text-muted small mb-3">
          <li><i className="bi bi-calendar3 me-2"></i>{formatDate(event.date)} &bull; {event.time}</li>
          <li><i className="bi bi-geo-alt me-2"></i>{event.venue}</li>
        </ul>

        <div className="d-flex gap-2">
          <Link to={`/events/${event._id}`} className="btn btn-outline-primary btn-sm flex-grow-1">
            View Event
          </Link>
          {!isCancelled && !past && (
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => onCancel(reg._id)}
              disabled={cancellingId === reg._id}
            >
              {cancellingId === reg._id ? (
                <span className="spinner-border spinner-border-sm"></span>
              ) : (
                <><i className="bi bi-x-circle me-1"></i>Cancel</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyRegistrations;
