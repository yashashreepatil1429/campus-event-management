// eventController.js - CRUD operations for Events
// GET routes are public; POST/PUT/DELETE require admin role

const Event = require('../models/Event');
const Registration = require('../models/Registration');

// @desc    Get all events (with search, filter, pagination)
// @route   GET /api/events
// @access  Public
const getEvents = async (req, res, next) => {
  try {
    const { search, category, date, page = 1, limit = 9 } = req.query;

    // Build query object dynamically based on filters
    let query = { isActive: true };

    // Search by title or description using MongoDB text index
    if (search) {
      query.$text = { $search: search };
    }

    // Filter by category
    if (category && category !== 'All') {
      query.category = category;
    }

    // Filter events on or after the given date
    if (date) {
      query.date = { $gte: new Date(date) };
    }

    // Count total matching documents for pagination info
    const total = await Event.countDocuments(query);

    // Fetch events with pagination
    // skip: how many to skip | limit: how many to return
    const events = await Event.find(query)
      .populate('createdBy', 'name email') // Join: get creator's name and email
      .sort({ date: 1 })                   // Sort by date ascending (upcoming first)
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

// @desc    Get single event by ID
// @route   GET /api/events/:id
// @access  Public
const getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id).populate('createdBy', 'name email');

    if (!event || !event.isActive) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    res.status(200).json({ success: true, event });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new event
// @route   POST /api/events
// @access  Private - Admin only
const createEvent = async (req, res, next) => {
  try {
    const { title, description, category, date, time, venue, totalSeats, image, tags } = req.body;

    const event = await Event.create({
      title,
      description,
      category,
      date,
      time,
      venue,
      totalSeats,
      image,
      tags,
      createdBy: req.user._id, // Set creator to currently logged-in admin
    });

    res.status(201).json({ success: true, message: 'Event created successfully', event });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private - Admin only
const updateEvent = async (req, res, next) => {
  try {
    let event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // If totalSeats is being updated, adjust availableSeats accordingly
    if (req.body.totalSeats) {
      const registeredCount = event.totalSeats - event.availableSeats;
      req.body.availableSeats = req.body.totalSeats - registeredCount;

      if (req.body.availableSeats < 0) {
        return res.status(400).json({
          success: false,
          message: `Cannot reduce seats below current registrations (${registeredCount} registered)`,
        });
      }
    }

    event = await Event.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, message: 'Event updated successfully', event });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an event (soft delete - sets isActive to false)
// @route   DELETE /api/events/:id
// @access  Private - Admin only
const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // Soft delete: just mark as inactive instead of removing from DB
    // This preserves registration history
    await Event.findByIdAndUpdate(req.params.id, { isActive: false });

    res.status(200).json({ success: true, message: 'Event deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getEvents, getEventById, createEvent, updateEvent, deleteEvent };
