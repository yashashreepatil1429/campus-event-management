// registrationRoutes.js - Routes for student event registrations
const express = require('express');
const router = express.Router();

const { registerForEvent, cancelRegistration, getMyRegistrations } = require('../controllers/registrationController');
const { protect, authorize } = require('../middleware/auth');

// All registration routes require login
// Students only - admins view registrations via admin routes

// GET /api/registrations/my - view my registrations
router.get('/my', protect, authorize('student'), getMyRegistrations);

// POST /api/registrations/:eventId - register for an event
router.post('/:eventId', protect, authorize('student'), registerForEvent);

// PUT /api/registrations/:id/cancel - cancel a registration
router.put('/:id/cancel', protect, authorize('student'), cancelRegistration);

module.exports = router;
