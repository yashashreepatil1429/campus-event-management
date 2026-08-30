// EventDetail.js - Full details of a single event + registration button
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEventById } from '../../services/eventService';
import { registerForEvent } from '../../services/registrationService';
import { useAuth } from '../../context/AuthContext';
import Spinner from '../../components/Spinner';
import { formatDate, getCategoryColor, isEventPast, getErrorMessage } from '../../utils/helpers';

const EventDetail = () => {
  const { id } = useParams(); // Get event ID from URL
  const navigate = useNavigate();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const data = await getEventById(id);
        setEvent(data.event);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleRegister = async () => {
    if (!user) {
      return navigate('/login');
    }

    setRegistering(true);
    setError('');
    setSuccessMsg('');

    try {
      await registerForEvent(id);
      setSuccessMsg('You have successfully registered for this event!');
      // Update the seat count in UI
      setEvent(prev => ({ ...prev, availableSeats: prev.availableSeats - 1 }));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setRegistering(false);
    }
  };

  if (loading) return <div className="container py-5"><Spinner /></div>;
  if (error && !event) return <div className="container py-5"><div className="alert alert-danger">{error}</div></div>;
  if (!event) return null;

  const past = isEventPast(event.date);
  const isFull = event.availableSeats <= 0;
  const seatsPercent = Math.round(((event.totalSeats - event.availableSeats) / event.totalSeats) * 100);

  return (
    <div className="container py-4">
      <button className="btn btn-outline-secondary btn-sm mb-4" onClick={() => navigate(-1)}>
        <i className="bi bi-arrow-left me-2"></i>Back to Events
      </button>

      <div className="row g-4">
        {/* Main Content */}
        <div className="col-lg-8">
          <div className="card border-0 shadow">
            {event.image && (
              <img
                src={event.image}
                className="card-img-top"
                alt={event.title}
                style={{ maxHeight: '300px', objectFit: 'cover' }}
              />
            )}
            <div className="card-body p-4">
              {/* Badges */}
              <div className="mb-3">
                <span className={`badge bg-${getCategoryColor(event.category)} me-2`}>
                  {event.category}
                </span>
                {past && <span className="badge bg-secondary me-2">Past Event</span>}
                {isFull && !past && <span className="badge bg-danger">Houseful</span>}
              </div>

              <h2 className="fw-bold mb-3">{event.title}</h2>
              <p className="text-muted">{event.description}</p>

              {/* Tags */}
              {event.tags && event.tags.length > 0 && (
                <div className="mt-3">
                  {event.tags.map((tag, i) => (
                    <span key={i} className="badge bg-light text-dark me-1 border">#{tag}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          {/* Event Info Card */}
          <div className="card border-0 shadow mb-4">
            <div className="card-header bg-primary text-white fw-bold">
              <i className="bi bi-info-circle me-2"></i>Event Details
            </div>
            <div className="card-body">
              <ul className="list-unstyled mb-0">
                <li className="py-2 border-bottom">
                  <i className="bi bi-calendar3 text-primary me-2"></i>
                  <strong>Date:</strong> {formatDate(event.date)}
                </li>
                <li className="py-2 border-bottom">
                  <i className="bi bi-clock text-primary me-2"></i>
                  <strong>Time:</strong> {event.time}
                </li>
                <li className="py-2 border-bottom">
                  <i className="bi bi-geo-alt text-primary me-2"></i>
                  <strong>Venue:</strong> {event.venue}
                </li>
                <li className="py-2 border-bottom">
                  <i className="bi bi-tag text-primary me-2"></i>
                  <strong>Category:</strong> {event.category}
                </li>
                <li className="py-2">
                  <i className="bi bi-people text-primary me-2"></i>
                  <strong>Seats:</strong> {event.availableSeats} of {event.totalSeats} available
                </li>
              </ul>

              {/* Seat capacity bar */}
              <div className="mt-3">
                <div className="d-flex justify-content-between small text-muted mb-1">
                  <span>Capacity</span>
                  <span>{seatsPercent}% filled</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div
                    className={`progress-bar ${seatsPercent >= 80 ? 'bg-danger' : seatsPercent >= 50 ? 'bg-warning' : 'bg-success'}`}
                    style={{ width: `${seatsPercent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Card */}
          <div className="card border-0 shadow">
            <div className="card-body p-4">
              {successMsg && (
                <div className="alert alert-success">
                  <i className="bi bi-check-circle me-2"></i>{successMsg}
                </div>
              )}
              {error && (
                <div className="alert alert-danger">
                  <i className="bi bi-exclamation-triangle me-2"></i>{error}
                </div>
              )}

              {past ? (
                <div className="text-center text-muted py-2">
                  <i className="bi bi-calendar-x display-5"></i>
                  <p className="mt-2">This event has already ended.</p>
                </div>
              ) : user?.role === 'admin' ? (
                <p className="text-muted text-center">Admins cannot register for events.</p>
              ) : isFull ? (
                <div className="text-center">
                  <span className="badge bg-danger fs-6 px-3 py-2">Event is Full</span>
                </div>
              ) : (
                <button
                  className="btn btn-primary w-100 py-2 fw-bold"
                  onClick={handleRegister}
                  disabled={registering}
                >
                  {registering ? (
                    <><span className="spinner-border spinner-border-sm me-2"></span>Registering...</>
                  ) : user ? (
                    <><i className="bi bi-check2-circle me-2"></i>Register for this Event</>
                  ) : (
                    <><i className="bi bi-box-arrow-in-right me-2"></i>Login to Register</>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
