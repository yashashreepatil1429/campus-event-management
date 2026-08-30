// adminRoutes.js - Admin-only dashboard and management routes
const express = require('express');
const router = express.Router();

const { getDashboardStats, getAllStudents, getEventRegistrations, getAllEventsAdmin } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All admin routes require: logged in + admin role
router.use(protect, authorize('admin')); // Apply middleware to ALL routes in this file

router.get('/stats', getDashboardStats);
router.get('/students', getAllStudents);
router.get('/events', getAllEventsAdmin);
router.get('/events/:eventId/registrations', getEventRegistrations);

module.exports = router;
