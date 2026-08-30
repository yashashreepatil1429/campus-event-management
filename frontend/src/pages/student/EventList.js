// EventList.js - Browse all events with search and category filter
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import EventCard from '../../components/EventCard';
import Spinner from '../../components/Spinner';
import { getEvents } from '../../services/eventService';
import { getErrorMessage } from '../../utils/helpers';

const CATEGORIES = ['All', 'Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar', 'Academic', 'Other'];

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);

  // useSearchParams lets us read/write URL query params (e.g., ?category=Sports)
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'All';

  // Fetch events whenever filters or page changes
  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line
  }, [search, category, currentPage]);

  const fetchEvents = async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page: currentPage, limit: 9 };
      if (search) params.search = search;
      if (category !== 'All') params.category = category;

      const data = await getEvents(params);
      setEvents(data.events);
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
    const val = e.target.elements.searchInput.value.trim();
    setCurrentPage(1);
    setSearchParams(val ? { search: val, category } : { category });
  };

  const handleCategory = (cat) => {
    setCurrentPage(1);
    setSearchParams(search ? { search, category: cat } : { category: cat });
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-4">
        <i className="bi bi-calendar-event me-2 text-primary"></i>Campus Events
      </h2>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-4">
        <div className="input-group input-group-lg shadow-sm">
          <input
            name="searchInput"
            type="text"
            className="form-control border-end-0"
            placeholder="Search events by name or description..."
            defaultValue={search}
          />
          <button className="btn btn-primary px-4" type="submit">
            <i className="bi bi-search"></i>
          </button>
        </div>
      </form>

      {/* Category Filter Buttons */}
      <div className="d-flex flex-wrap gap-2 mb-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-outline-secondary'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      {!loading && (
        <p className="text-muted small mb-3">
          Showing {events.length} of {total} events
          {search && <> for "<strong>{search}</strong>"</>}
          {category !== 'All' && <> in <strong>{category}</strong></>}
        </p>
      )}

      {/* Events Grid */}
      {loading ? (
        <Spinner message="Loading events..." />
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : events.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-calendar-x display-3 text-muted"></i>
          <h5 className="mt-3 text-muted">No events found</h5>
          <button className="btn btn-outline-primary mt-2" onClick={() => setSearchParams({})}>
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className="row g-4">
            {events.map((event) => (
              <div key={event._id} className="col-md-4 col-sm-6">
                <EventCard event={event} />
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="mt-5 d-flex justify-content-center">
              <ul className="pagination">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(p => p - 1)}>
                    &laquo; Prev
                  </button>
                </li>
                {[...Array(totalPages)].map((_, i) => (
                  <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                      {i + 1}
                    </button>
                  </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(p => p + 1)}>
                    Next &raquo;
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  );
};

export default EventList;
