// generateToken.js - Utility to create a JWT token
// Called after login/register to issue a token to the user

const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  // jwt.sign(payload, secret, options)
  // payload: what we store inside the token (user's id)
  // The token expires based on JWT_EXPIRE env variable (e.g., "7d")
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

module.exports = generateToken;
