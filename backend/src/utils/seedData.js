// seedData.js - Populates database with sample data for testing
// Run with: node src/utils/seedData.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');

    // Clear existing data
    await User.deleteMany();
    await Event.deleteMany();
    await Registration.deleteMany();
    console.log('Cleared existing data...');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@campus.com',
      password: 'admin123',
      role: 'admin',
    });

    // Create sample students
    const students = await User.create([
      { name: 'Rahul Sharma', email: 'rahul@student.com', password: 'student123', role: 'student', rollNumber: 'BCA001', department: 'BCA', phone: '9876543210' },
      { name: 'Priya Patel', email: 'priya@student.com', password: 'student123', role: 'student', rollNumber: 'BCA002', department: 'BCA', phone: '9876543211' },
      { name: 'Amit Kumar', email: 'amit@student.com', password: 'student123', role: 'student', rollNumber: 'BCA003', department: 'BCA', phone: '9876543212' },
    ]);

    // Create sample events
    const events = await Event.create([
      {
        title: 'Annual Tech Fest 2024',
        description: 'A grand celebration of technology with coding competitions, hackathons, and tech talks by industry experts.',
        category: 'Technical',
        date: new Date('2024-12-20'),
        time: '09:00 AM',
        venue: 'Main Auditorium',
        totalSeats: 200,
        createdBy: admin._id,
        tags: ['coding', 'hackathon', 'technology'],
      },
      {
        title: 'Cultural Night 2024',
        description: 'An evening of music, dance, and drama performances by talented students of our campus.',
        category: 'Cultural',
        date: new Date('2024-12-25'),
        time: '06:00 PM',
        venue: 'Open Air Theatre',
        totalSeats: 300,
        createdBy: admin._id,
        tags: ['music', 'dance', 'drama'],
      },
      {
        title: 'Web Development Workshop',
        description: 'Hands-on workshop on building modern web applications using React, Node.js and MongoDB.',
        category: 'Workshop',
        date: new Date('2024-12-15'),
        time: '10:00 AM',
        venue: 'Computer Lab 1',
        totalSeats: 30,
        createdBy: admin._id,
        tags: ['react', 'nodejs', 'mongodb', 'web'],
      },
      {
        title: 'Inter-College Cricket Tournament',
        description: 'Annual cricket tournament with teams from 10 colleges competing for the championship trophy.',
        category: 'Sports',
        date: new Date('2024-12-22'),
        time: '08:00 AM',
        venue: 'Sports Ground',
        totalSeats: 100,
        createdBy: admin._id,
        tags: ['cricket', 'sports', 'tournament'],
      },
      {
        title: 'Career Guidance Seminar',
        description: 'Expert panel discusses career opportunities in IT, higher education options, and placement preparation.',
        category: 'Seminar',
        date: new Date('2024-12-18'),
        time: '11:00 AM',
        venue: 'Seminar Hall',
        totalSeats: 150,
        createdBy: admin._id,
        tags: ['career', 'placement', 'guidance'],
      },
    ]);

    console.log(`\nSeed data created successfully!`);
    console.log('=================================');
    console.log('Admin Login:');
    console.log('  Email:    admin@campus.com');
    console.log('  Password: admin123');
    console.log('\nStudent Login:');
    console.log('  Email:    rahul@student.com');
    console.log('  Password: student123');
    console.log(`\nCreated: ${students.length} students, ${events.length} events`);
    console.log('=================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();
