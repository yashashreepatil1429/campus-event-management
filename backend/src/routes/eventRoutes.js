// eventRoutes.js - Routes for event CRUD
const express = require('express');
const router = express.Router();

const { getEvents, getEventById, createEvent, updateEvent, deleteEvent } = require('../controllers/eventController');
const { protect, authorize } = require('../middleware/auth');

// Public routes - anyone can view events
router.get('/', getEvents);
router.get('/:id', getEventById);

// Admin-only routes - must be logged in AND have role 'admin'
router.post('/', protect, authorize('admin'), createEvent);
router.put('/:id', protect, authorize('admin'), updateEvent);
router.delete('/:id', protect, authorize('admin'), deleteEvent);

module.exports = router;
