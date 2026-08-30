// ProtectedRoute.js - Wrapper component that guards routes
// If user is not logged in → redirect to /login
// If user doesn't have required role → redirect to home

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// role prop: 'admin' | 'student' | undefined (any logged-in user)
const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();

  // Show spinner while checking auth state (localStorage check)
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Not logged in → go to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Wrong role → go to home
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
