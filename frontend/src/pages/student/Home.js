// Home.js - Landing / home page
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <section
        className="bg-primary text-white py-5"
        style={{
          background: 'linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)',
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div className="container text-center">
          <i className="bi bi-calendar-event display-1 mb-3"></i>
          <h1 className="display-4 fw-bold mb-3">Campus Event Management</h1>
          <p className="lead mb-4 opacity-75">
            Discover, register, and manage campus events all in one place.
            Never miss a workshop, seminar, or cultural fest again!
          </p>
          {user ? (
            <Link to="/events" className="btn btn-light btn-lg px-5">
              <i className="bi bi-grid me-2"></i>Browse Events
            </Link>
          ) : (
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <Link to="/register" className="btn btn-light btn-lg px-5">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-outline-light btn-lg px-5">
                Login
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Why Use CampusEvents?</h2>
          <div className="row g-4">
            {[
              { icon: 'bi-search', title: 'Discover Events', desc: 'Browse and search events by category, date, or keyword.', color: 'primary' },
              { icon: 'bi-check2-circle', title: 'Easy Registration', desc: 'Register for events with a single click. Cancel anytime.', color: 'success' },
              { icon: 'bi-bar-chart', title: 'Track Activity', desc: 'View your registered events and keep track of your campus life.', color: 'warning' },
              { icon: 'bi-shield-check', title: 'Secure & Simple', desc: 'JWT-based authentication keeps your data safe.', color: 'info' },
            ].map((feat, i) => (
              <div key={i} className="col-md-3 col-sm-6">
                <div className="card border-0 shadow-sm h-100 text-center p-3">
                  <div className={`display-5 text-${feat.color} mb-3`}>
                    <i className={`bi ${feat.icon}`}></i>
                  </div>
                  <h5 className="fw-bold">{feat.title}</h5>
                  <p className="text-muted small">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Categories Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Event Categories</h2>
          <div className="row g-3 justify-content-center">
            {[
              { name: 'Technical', icon: 'bi-cpu', color: 'primary' },
              { name: 'Cultural', icon: 'bi-music-note-beamed', color: 'warning' },
              { name: 'Sports', icon: 'bi-trophy', color: 'success' },
              { name: 'Workshop', icon: 'bi-tools', color: 'info' },
              { name: 'Seminar', icon: 'bi-mic', color: 'secondary' },
              { name: 'Academic', icon: 'bi-book', color: 'danger' },
            ].map((cat, i) => (
              <div key={i} className="col-6 col-md-2">
                <Link
                  to={`/events?category=${cat.name}`}
                  className={`btn btn-outline-${cat.color} w-100 py-3 d-flex flex-column align-items-center gap-2`}
                >
                  <i className={`bi ${cat.icon} fs-3`}></i>
                  <span className="small">{cat.name}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-5 bg-primary text-white text-center">
          <div className="container">
            <h3 className="fw-bold mb-3">Ready to get started?</h3>
            <p className="mb-4 opacity-75">Join hundreds of students managing their campus life with CampusEvents.</p>
            <Link to="/register" className="btn btn-light btn-lg px-5">
              Register Now — It's Free
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
