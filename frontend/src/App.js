// App.js - Root component that sets up all routes
// React Router v6 uses <Routes> and <Route> components

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Context
import { AuthProvider } from './context/AuthContext';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages — Auth
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Pages — Student (public or student-only)
import Home from './pages/student/Home';
import EventList from './pages/student/EventList';
import EventDetail from './pages/student/EventDetail';
import MyRegistrations from './pages/student/MyRegistrations';

// Pages — Admin
import Dashboard from './pages/admin/Dashboard';
import ManageEvents from './pages/admin/ManageEvents';
import EventForm from './pages/admin/EventForm';
import Students from './pages/admin/Students';

function App() {
  return (
    // AuthProvider wraps everything so all components can access auth state
    <AuthProvider>
      <Router>
        {/* d-flex flex-column min-vh-100 makes footer stick to bottom */}
        <div className="d-flex flex-column min-vh-100">
          <Navbar />

          {/* Main content grows to fill available space */}
          <main className="flex-grow-1">
            <Routes>
              {/* ---- Public Routes ---- */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/events" element={<EventList />} />
              <Route path="/events/:id" element={<EventDetail />} />

              {/* ---- Student Protected Routes ---- */}
              <Route
                path="/my-registrations"
                element={
                  <ProtectedRoute role="student">
                    <MyRegistrations />
                  </ProtectedRoute>
                }
              />

              {/* ---- Admin Protected Routes ---- */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute role="admin">
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/events"
                element={
                  <ProtectedRoute role="admin">
                    <ManageEvents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/events/new"
                element={
                  <ProtectedRoute role="admin">
                    <EventForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/events/edit/:id"
                element={
                  <ProtectedRoute role="admin">
                    <EventForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/students"
                element={
                  <ProtectedRoute role="admin">
                    <Students />
                  </ProtectedRoute>
                }
              />

              {/* ---- Catch-all: redirect unknown URLs to home ---- */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
