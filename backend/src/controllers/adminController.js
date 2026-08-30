// adminController.js - Admin-only routes: dashboard stats, viewing all registrations/students
// All routes here are protected with protect + authorize('admin') middleware

const User = require('../models/User');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

// @desc    Get dashboard statistics (uses MongoDB Aggregation Pipeline)
// @route   GET /api/admin/stats
// @access  Private - Admin only
const getDashboardStats = async (req, res, next) => {
  try {
    // Run multiple DB queries in parallel using Promise.all for efficiency
    const [totalStudents, totalEvents, totalRegistrations, recentRegistrations] = await Promise.all([
      // Count all students
      User.countDocuments({ role: 'student' }),

      // Count all active events
      Event.countDocuments({ isActive: true }),

      // Count all active registrations
      Registration.countDocuments({ status: 'registered' }),

      // Get 5 most recent registrations with student and event details
      Registration.find({ status: 'registered' })
        .populate('student', 'name email rollNumber')
        .populate('event', 'title date')
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    // --- Aggregation Pipeline: Registrations per event ---
    // This is a MongoDB aggregation: groups registrations by event and counts them
    const registrationsPerEvent = await Registration.aggregate([
      { $match: { status: 'registered' } },           // Step 1: Only active registrations
      { $group: { _id: '$event', count: { $sum: 1 } } }, // Step 2: Group by event, count each
      {
        $lookup: {                                     // Step 3: Join with Events collection
          from: 'events',
          localField: '_id',
          foreignField: '_id',
          as: 'eventDetails',
        },
      },
      { $unwind: '$eventDetails' },                   // Step 4: Flatten the array
      {
        $project: {                                   // Step 5: Shape the output
          eventTitle: '$eventDetails.title',
          eventDate: '$eventDetails.date',
          category: '$eventDetails.category',
          count: 1,
          totalSeats: '$eventDetails.totalSeats',
        },
      },
      { $sort: { count: -1 } },                       // Step 6: Sort by most registrations
      { $limit: 10 },
    ]);

    // --- Aggregation: Registrations by category ---
    const registrationsByCategory = await Registration.aggregate([
      { $match: { status: 'registered' } },
      {
        $lookup: {
          from: 'events',
          localField: 'event',
          foreignField: '_id',
          as: 'eventDetails',
        },
      },
      { $unwind: '$eventDetails' },
      { $group: { _id: '$eventDetails.category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalStudents,
        totalEvents,
        totalRegistrations,
        recentRegistrations,
        registrationsPerEvent,
        registrationsByCategory,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registered students (with optional search)
// @route   GET /api/admin/students
// @access  Private - Admin only
const getAllStudents = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;

    let query = { role: 'student' };

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },       // case-insensitive search
        { email: { $regex: search, $options: 'i' } },
        { rollNumber: { $regex: search, $options: 'i' } },
      ];
    }

    const total = await User.countDocuments(query);
    const students = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      count: students.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
      students,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registrations for a specific event
// @route   GET /api/admin/events/:eventId/registrations
// @access  Private - Admin only
const getEventRegistrations = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const registrations = await Registration.find({
      event: req.params.eventId,
      status: 'registered',
    }).populate('student', 'name email rollNumber department phone');

    res.status(200).json({
      success: true,
      event: { title: event.title, date: event.date, venue: event.venue },
      count: registrations.length,
      registrations,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all events including inactive ones (admin view)
// @route   GET /api/admin/events
// @access  Private - Admin only
const getAllEventsAdmin = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const total = await Event.countDocuments();
    const events = await Event.find()
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      count: events.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
      events,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats, getAllStudents, getEventRegistrations, getAllEventsAdmin };
