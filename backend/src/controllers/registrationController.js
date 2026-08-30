// registrationController.js - Student event registration logic
// Students can register for events and cancel their registrations

const Registration = require('../models/Registration');
const Event = require('../models/Event');

// @desc    Register for an event
// @route   POST /api/registrations/:eventId
// @access  Private - Student only
const registerForEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.eventId);

    // Check if event exists and is active
    if (!event || !event.isActive) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // Check if seats are available
    if (event.availableSeats <= 0) {
      return res.status(400).json({ success: false, message: 'No seats available for this event' });
    }

    // Check if student already registered for this event
    // The compound index on Registration ensures this but we give a friendly message
    const existingReg = await Registration.findOne({
      student: req.user._id,
      event: req.params.eventId,
    });

    if (existingReg) {
      if (existingReg.status === 'registered') {
        return res.status(400).json({ success: false, message: 'You have already registered for this event' });
      }
      // If previously cancelled, re-activate the registration
      existingReg.status = 'registered';
      existingReg.registeredAt = Date.now();
      await existingReg.save();

      // Decrease available seats
      await Event.findByIdAndUpdate(req.params.eventId, { $inc: { availableSeats: -1 } });

      return res.status(200).json({ success: true, message: 'Successfully re-registered for the event', registration: existingReg });
    }

    // Create new registration
    const registration = await Registration.create({
      student: req.user._id,
      event: req.params.eventId,
    });

    // Decrease available seats by 1 using $inc (atomic operation)
    await Event.findByIdAndUpdate(req.params.eventId, { $inc: { availableSeats: -1 } });

    res.status(201).json({ success: true, message: 'Successfully registered for the event', registration });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel a registration
// @route   PUT /api/registrations/:id/cancel
// @access  Private - Student only
const cancelRegistration = async (req, res, next) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }

    // Make sure the student can only cancel their OWN registration
    if (registration.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this registration' });
    }

    if (registration.status === 'cancelled') {
      return res.status(400).json({ success: false, message: 'Registration is already cancelled' });
    }

    // Update registration status
    registration.status = 'cancelled';
    await registration.save();

    // Give back the seat to the event
    await Event.findByIdAndUpdate(registration.event, { $inc: { availableSeats: 1 } });

    res.status(200).json({ success: true, message: 'Registration cancelled successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registrations of logged-in student
// @route   GET /api/registrations/my
// @access  Private - Student only
const getMyRegistrations = async (req, res, next) => {
  try {
    // populate('event') fetches the full event details instead of just the ObjectId
    const registrations = await Registration.find({ student: req.user._id })
      .populate('event', 'title category date time venue availableSeats totalSeats image')
      .sort({ createdAt: -1 }); // Most recent first

    res.status(200).json({ success: true, count: registrations.length, registrations });
  } catch (error) {
    next(error);
  }
};

module.exports = { registerForEvent, cancelRegistration, getMyRegistrations };
