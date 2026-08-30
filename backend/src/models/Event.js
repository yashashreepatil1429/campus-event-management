// Event.js - Mongoose model for Events collection
// Stores all campus events created by admin

const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      // Predefined categories for campus events
      enum: ['Academic', 'Cultural', 'Sports', 'Technical', 'Workshop', 'Seminar', 'Other'],
    },
    date: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    time: {
      type: String,
      required: [true, 'Event time is required'],
    },
    venue: {
      type: String,
      required: [true, 'Venue is required'],
      trim: true,
    },
    totalSeats: {
      type: Number,
      required: [true, 'Total seats is required'],
      min: [1, 'Must have at least 1 seat'],
    },
    // Tracks how many seats are still available
    availableSeats: {
      type: Number,
      min: [0, 'Available seats cannot be negative'],
    },
    // Reference to the admin who created this event
    // This is a MongoDB relationship using ObjectId reference
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',          // References the User model
      required: true,
    },
    image: {
      type: String,
      default: '',          // Optional event banner/image URL
    },
    isActive: {
      type: Boolean,
      default: true,        // Admin can deactivate events
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// --- Pre-save middleware ---
// Set availableSeats = totalSeats when creating a new event
eventSchema.pre('save', function (next) {
  if (this.isNew) {
    this.availableSeats = this.totalSeats;
  }
  next();
});

// --- Virtual field ---
// Calculate if event is full (virtual fields don't get stored in DB)
eventSchema.virtual('isFull').get(function () {
  return this.availableSeats === 0;
});

// Index for faster search queries on title and category
eventSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Event', eventSchema);
