// AuthContext.js - Global authentication state management using React Context API
// This allows any component in the app to access user data and auth functions
// without passing props through every level (prop drilling)

import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

// Step 1: Create the context
const AuthContext = createContext();

// Step 2: Create the Provider component that wraps the entire app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);       // Currently logged-in user object
  const [token, setToken] = useState(null);     // JWT token
  const [loading, setLoading] = useState(true); // True while checking localStorage on startup

  // On app load, check if user was previously logged in (token in localStorage)
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      // Set the token in axios headers for all future requests
      api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
    }
    setLoading(false);
  }, []);

  // Login function: saves token + user to state and localStorage
  const login = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    localStorage.setItem('token', jwtToken);
    localStorage.setItem('user', JSON.stringify(userData));
    api.defaults.headers.common['Authorization'] = `Bearer ${jwtToken}`;
  };

  // Logout function: clears everything
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete api.defaults.headers.common['Authorization'];
  };

  // isAdmin helper
  const isAdmin = user?.role === 'admin';
  const isStudent = user?.role === 'student';

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, isAdmin, isStudent }}>
      {children}
    </AuthContext.Provider>
  );
};

// Step 3: Custom hook so components can easily consume the context
// Usage: const { user, login, logout } = useAuth();
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
};

export default AuthContext;
