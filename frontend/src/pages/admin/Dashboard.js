// Dashboard.js - Admin dashboard with statistics and recent registrations
// Uses MongoDB aggregation data from the backend
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../../services/registrationService';
import Spinner from '../../components/Spinner';
import { formatDate, getErrorMessage } from '../../utils/helpers';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data.stats);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="container py-5"><Spinner message="Loading dashboard..." /></div>;
  if (error) return <div className="container py-5"><div className="alert alert-danger">{error}</div></div>;

  return (
    <div className="container-fluid py-4 px-4">
      <h2 className="fw-bold mb-4">
        <i className="bi bi-speedometer2 me-2 text-primary"></i>Admin Dashboard
      </h2>

      {/* ---- Stat Cards ---- */}
      <div className="row g-4 mb-5">
        <div className="col-md-3 col-sm-6">
          <StatCard
            icon="bi-people-fill"
            label="Total Students"
            value={stats.totalStudents}
            color="primary"
            link="/admin/students"
          />
        </div>
        <div className="col-md-3 col-sm-6">
          <StatCard
            icon="bi-calendar-event-fill"
            label="Active Events"
            value={stats.totalEvents}
            color="success"
            link="/admin/events"
          />
        </div>
        <div className="col-md-3 col-sm-6">
          <StatCard
            icon="bi-check2-all"
            label="Total Registrations"
            value={stats.totalRegistrations}
            color="warning"
          />
        </div>
        <div className="col-md-3 col-sm-6">
          <StatCard
            icon="bi-bar-chart-fill"
            label="Events Tracked"
            value={stats.registrationsPerEvent.length}
            color="info"
          />
        </div>
      </div>

      <div className="row g-4">
        {/* ---- Recent Registrations Table ---- */}
        <div className="col-lg-7">
          <div className="card border-0 shadow">
            <div className="card-header bg-white fw-bold py-3">
              <i className="bi bi-clock-history me-2 text-primary"></i>
              Recent Registrations
            </div>
            <div className="card-body p-0">
              {stats.recentRegistrations.length === 0 ? (
                <p className="text-muted text-center py-4">No registrations yet.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Student</th>
                        <th>Event</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentRegistrations.map((reg) => (
                        <tr key={reg._id}>
                          <td>
                            <div className="fw-semibold">{reg.student?.name}</div>
                            <div className="text-muted small">{reg.student?.rollNumber}</div>
                          </td>
                          <td className="small">{reg.event?.title}</td>
                          <td className="small text-muted">{formatDate(reg.event?.date)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ---- Registrations by Category ---- */}
        <div className="col-lg-5">
          <div className="card border-0 shadow">
            <div className="card-header bg-white fw-bold py-3">
              <i className="bi bi-pie-chart me-2 text-primary"></i>
              Registrations by Category
            </div>
            <div className="card-body">
              {stats.registrationsByCategory.length === 0 ? (
                <p className="text-muted text-center py-3">No data yet.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {stats.registrationsByCategory.map((item) => (
                    <li key={item._id} className="list-group-item px-0">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="fw-semibold">{item._id}</span>
                        <span className="badge bg-primary rounded-pill">{item.count}</span>
                      </div>
                      <div className="progress" style={{ height: '6px' }}>
                        <div
                          className="progress-bar"
                          style={{
                            width: `${(item.count / stats.totalRegistrations) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* ---- Top Events by Registrations ---- */}
        <div className="col-12">
          <div className="card border-0 shadow">
            <div className="card-header bg-white fw-bold py-3 d-flex justify-content-between align-items-center">
              <span><i className="bi bi-trophy me-2 text-primary"></i>Top Events by Registrations</span>
              <Link to="/admin/events" className="btn btn-sm btn-outline-primary">Manage Events</Link>
            </div>
            <div className="card-body p-0">
              {stats.registrationsPerEvent.length === 0 ? (
                <p className="text-muted text-center py-4">No registration data yet.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>#</th>
                        <th>Event</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Registered</th>
                        <th>Total Seats</th>
                        <th>Fill %</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.registrationsPerEvent.map((item, idx) => {
                        const fillPct = Math.round((item.count / item.totalSeats) * 100);
                        return (
                          <tr key={item._id}>
                            <td className="text-muted">{idx + 1}</td>
                            <td className="fw-semibold">{item.eventTitle}</td>
                            <td><span className="badge bg-secondary">{item.category}</span></td>
                            <td className="small">{formatDate(item.eventDate)}</td>
                            <td>{item.count}</td>
                            <td>{item.totalSeats}</td>
                            <td>
                              <div className="d-flex align-items-center gap-2">
                                <div className="progress flex-grow-1" style={{ height: '8px' }}>
                                  <div
                                    className={`progress-bar ${fillPct >= 80 ? 'bg-danger' : fillPct >= 50 ? 'bg-warning' : 'bg-success'}`}
                                    style={{ width: `${fillPct}%` }}
                                  ></div>
                                </div>
                                <span className="small text-muted">{fillPct}%</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable stat card component
const StatCard = ({ icon, label, value, color, link }) => {
  const content = (
    <div className={`card border-0 shadow border-start border-${color} border-4 h-100`}>
      <div className="card-body d-flex align-items-center gap-3">
        <div className={`bg-${color} bg-opacity-10 p-3 rounded`}>
          <i className={`bi ${icon} fs-3 text-${color}`}></i>
        </div>
        <div>
          <div className="text-muted small">{label}</div>
          <div className="fw-bold fs-3">{value}</div>
        </div>
      </div>
    </div>
  );

  return link ? <Link to={link} className="text-decoration-none">{content}</Link> : content;
};

export default Dashboard;
