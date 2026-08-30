// EventForm.js - Create or Edit an event (same form, dual purpose)
// If URL has :id param → edit mode; otherwise → create mode
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createEvent, updateEvent, getEventById } from '../../services/eventService';
import Spinner from '../../components/Spinner';
import { getErrorMessage } from '../../utils/helpers';

const CATEGORIES = ['Academic', 'Cultural', 'Sports', 'Technical', 'Workshop', 'Seminar', 'Other'];

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'Technical',
  date: '',
  time: '',
  venue: '',
  totalSeats: '',
  image: '',
  tags: '',   // Comma-separated string; converted to array before submitting
};

const EventForm = () => {
  const { id } = useParams();           // If id exists → edit mode
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(isEdit); // Only show loader if editing (need to fetch)
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // If edit mode, load the existing event data
  useEffect(() => {
    if (isEdit) {
      const fetchEvent = async () => {
        try {
          const data = await getEventById(id);
          const ev = data.event;
          setFormData({
            title: ev.title,
            description: ev.description,
            category: ev.category,
            // Format date for the date input (YYYY-MM-DD)
            date: ev.date ? new Date(ev.date).toISOString().split('T')[0] : '',
            time: ev.time,
            venue: ev.venue,
            totalSeats: ev.totalSeats,
            image: ev.image || '',
            tags: ev.tags ? ev.tags.join(', ') : '',
          });
        } catch (err) {
          setError(getErrorMessage(err));
        } finally {
          setLoading(false);
        }
      };
      fetchEvent();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      // Convert tags string "react, nodejs, web" → ["react", "nodejs", "web"]
      const submitData = {
        ...formData,
        totalSeats: Number(formData.totalSeats),
        tags: formData.tags
          ? formData.tags.split(',').map((t) => t.trim()).filter(Boolean)
          : [],
      };

      if (isEdit) {
        await updateEvent(id, submitData);
      } else {
        await createEvent(submitData);
      }

      navigate('/admin/events');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="container py-5"><Spinner /></div>;

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Back button */}
          <button className="btn btn-outline-secondary btn-sm mb-4" onClick={() => navigate(-1)}>
            <i className="bi bi-arrow-left me-2"></i>Back
          </button>

          <div className="card border-0 shadow">
            <div className="card-header bg-primary text-white py-3">
              <h4 className="mb-0">
                <i className={`bi ${isEdit ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
                {isEdit ? 'Edit Event' : 'Create New Event'}
              </h4>
            </div>
            <div className="card-body p-4">
              {error && (
                <div className="alert alert-danger">
                  <i className="bi bi-exclamation-triangle me-2"></i>{error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  {/* Title */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">Event Title *</label>
                    <input
                      type="text"
                      name="title"
                      className="form-control"
                      placeholder="e.g. Annual Tech Fest 2024"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Description */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">Description *</label>
                    <textarea
                      name="description"
                      className="form-control"
                      rows={4}
                      placeholder="Describe the event..."
                      value={formData.description}
                      onChange={handleChange}
                      required
                    ></textarea>
                    <div className="form-text">{formData.description.length}/1000 characters</div>
                  </div>

                  {/* Category */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Category *</label>
                    <select
                      name="category"
                      className="form-select"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  {/* Total Seats */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Total Seats *</label>
                    <input
                      type="number"
                      name="totalSeats"
                      className="form-control"
                      placeholder="e.g. 100"
                      min={1}
                      value={formData.totalSeats}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Date */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Event Date *</label>
                    <input
                      type="date"
                      name="date"
                      className="form-control"
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Time */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Event Time *</label>
                    <input
                      type="text"
                      name="time"
                      className="form-control"
                      placeholder="e.g. 10:00 AM"
                      value={formData.time}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Venue */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">Venue *</label>
                    <input
                      type="text"
                      name="venue"
                      className="form-control"
                      placeholder="e.g. Main Auditorium, Computer Lab 2"
                      value={formData.venue}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Image URL */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Event Image URL <span className="text-muted fw-normal">(optional)</span>
                    </label>
                    <input
                      type="url"
                      name="image"
                      className="form-control"
                      placeholder="https://example.com/event-banner.jpg"
                      value={formData.image}
                      onChange={handleChange}
                    />
                    {formData.image && (
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="mt-2 rounded"
                        style={{ maxHeight: '120px', objectFit: 'cover' }}
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    )}
                  </div>

                  {/* Tags */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Tags <span className="text-muted fw-normal">(optional, comma-separated)</span>
                    </label>
                    <input
                      type="text"
                      name="tags"
                      className="form-control"
                      placeholder="e.g. coding, hackathon, technology"
                      value={formData.tags}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="col-12 mt-2">
                    <button
                      type="submit"
                      className="btn btn-primary px-5 py-2"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <><span className="spinner-border spinner-border-sm me-2"></span>
                          {isEdit ? 'Updating...' : 'Creating...'}</>
                      ) : (
                        <><i className={`bi ${isEdit ? 'bi-check2' : 'bi-plus-lg'} me-2`}></i>
                          {isEdit ? 'Update Event' : 'Create Event'}</>
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary ms-3 px-4 py-2"
                      onClick={() => navigate('/admin/events')}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventForm;
