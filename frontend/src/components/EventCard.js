// EventCard.js - Reusable card component to display a single event in list view
import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate, getCategoryColor, truncateText, isEventPast } from '../utils/helpers';

const EventCard = ({ event }) => {
  const past = isEventPast(event.date);

  return (
    <div className="card h-100 shadow-sm border-0 event-card">
      {/* Event image or placeholder */}
      {event.image ? (
        <img src={event.image} className="card-img-top" alt={event.title} style={{ height: '160px', objectFit: 'cover' }} />
      ) : (
        <div
          className={`card-img-top d-flex align-items-center justify-content-center bg-${getCategoryColor(event.category)} bg-opacity-10`}
          style={{ height: '160px' }}
        >
          <i className="bi bi-calendar-event display-4 text-secondary"></i>
        </div>
      )}

      <div className="card-body d-flex flex-column">
        {/* Category badge */}
        <div className="mb-2">
          <span className={`badge bg-${getCategoryColor(event.category)}`}>
            {event.category}
          </span>
          {past && <span className="badge bg-secondary ms-2">Past Event</span>}
          {event.availableSeats === 0 && !past && (
            <span className="badge bg-danger ms-2">Full</span>
          )}
        </div>

        <h5 className="card-title">{event.title}</h5>
        <p className="card-text text-muted small flex-grow-1">
          {truncateText(event.description, 90)}
        </p>

        {/* Event meta info */}
        <div className="mt-2 text-muted small">
          <div><i className="bi bi-calendar3 me-1"></i>{formatDate(event.date)} &bull; {event.time}</div>
          <div><i className="bi bi-geo-alt me-1"></i>{event.venue}</div>
          <div>
            <i className="bi bi-people me-1"></i>
            {event.availableSeats} / {event.totalSeats} seats available
          </div>
        </div>
      </div>

      <div className="card-footer bg-transparent border-0 pt-0">
        <Link to={`/events/${event._id}`} className="btn btn-primary btn-sm w-100">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
