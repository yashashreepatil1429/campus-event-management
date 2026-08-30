// User.js - Mongoose model for Users collection
// Stores both students and admins. Role field differentiates them.

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,         // No two users with same email
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
      select: false,        // Don't return password in queries by default
    },
    role: {
      type: String,
      enum: ['student', 'admin'],   // Only these two values allowed
      default: 'student',
    },
    // Extra profile info for students
    rollNumber: {
      type: String,
      trim: true,
    },
    department: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,   // Adds createdAt and updatedAt automatically
  }
);

// --- Mongoose Middleware (Pre-save hook) ---
// Hash password before saving to DB - runs every time a user is saved
userSchema.pre('save', async function (next) {
  // Only hash if password was modified (avoid re-hashing on other updates)
  if (!this.isModified('password')) return next();

  // bcrypt salt rounds: 10 is a good balance of security and speed
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// --- Instance Method ---
// Compare entered password with hashed password in DB
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
