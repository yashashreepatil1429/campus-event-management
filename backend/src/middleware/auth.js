// auth.js - JWT Authentication & Role Authorization Middleware
// These functions run BEFORE the actual route handler to protect routes

const jwt = require('jsonwebtoken');
const User = require('../models/User');

// --- Middleware 1: protect ---
// Verifies JWT token. If valid, attaches user to req.user
// Use this on any route that requires login
const protect = async (req, res, next) => {
  let token;

  // JWT is sent in the Authorization header as: "Bearer <token>"
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1]; // Extract token after "Bearer "
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
  }

  try {
    // Verify the token using the secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user (without password) to req so route handlers can use it
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found' });
    }

    next(); // Token is valid, proceed to the route handler
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Not authorized, invalid token' });
  }
};

// --- Middleware 2: authorize ---
// Role-based access control. Call AFTER protect middleware.
// Usage: authorize('admin') or authorize('admin', 'student')
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role '${req.user.role}' is not allowed to access this resource`,
      });
    }
    next();
  };
};

module.exports = { protect, authorize };
