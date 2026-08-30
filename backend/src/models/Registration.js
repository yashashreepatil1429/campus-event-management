// Registration.js - Mongoose model for Registrations collection
// This is a JOIN table equivalent in MongoDB - links Users and Events
// A Registration document means: "this student registered for this event"

const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    // Reference to the student who registered
    // MongoDB relationship: Registration -> User (many-to-one)
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',            // Refers to User model
      required: true,
    },
    // Reference to the event they registered for
    // MongoDB relationship: Registration -> Event (many-to-one)
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',           // Refers to Event model
      required: true,
    },
    status: {
      type: String,
      enum: ['registered', 'cancelled'],
      default: 'registered',
    },
    // When the student actually registered
    registeredAt: {
      type: Date,
      default: Date.now,
    },
    // Optional: any notes or special requests
    notes: {
      type: String,
      maxlength: [200, 'Notes cannot exceed 200 characters'],
    },
  },
  {
    timestamps: true,
  }
);

// --- Compound Unique Index ---
// A student can only register ONCE for the same event
// This prevents duplicate registrations at the database level
registrationSchema.index({ student: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('Registration', registrationSchema);
