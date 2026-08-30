# Campus Event Management System

A full-stack MERN (MongoDB, Express, React, Node.js) web application that allows students to discover and register for campus events, while admins can manage events and view statistics.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [MongoDB Collections](#mongodb-collections)
- [How It Works](#how-it-works)
- [Demo Credentials](#demo-credentials)

---

## Project Overview

Campus Event Management System is a beginner-to-intermediate level MERN project built for BCA students. It demonstrates:

- **REST API design** with Express.js
- **JWT-based authentication** with role-based access control
- **MongoDB relationships** using Mongoose references (`populate`)
- **MongoDB aggregation pipelines** for statistics
- **React state management** using Context API
- **Responsive UI** using Bootstrap 5

---

## Features

### Student
- Register and login with JWT authentication
- Browse all upcoming campus events
- Search events by keyword and filter by category
- View full event details (date, venue, available seats)
- Register for an event (with real-time seat tracking)
- View all personal registrations
- Cancel an active registration

### Admin
- Secure admin login (separate from student)
- Create, update, and delete events
- View all registered students with search
- View students registered for each specific event
- Dashboard with live statistics:
  - Total students, events, registrations
  - Registrations per category (bar visualization)
  - Top events by registrations

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, React Router v6, Bootstrap 5 |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB, Mongoose ODM               |
| Auth      | JSON Web Tokens (JWT), bcryptjs     |
| HTTP      | Axios                               |
| Dev Tools | Nodemon, Create React App           |

---

## Folder Structure

```
campus-event-management/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js               # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js   # Register, login, profile
│   │   │   ├── eventController.js  # Event CRUD
│   │   │   ├── registrationController.js  # Register/cancel events
│   │   │   └── adminController.js  # Stats, students, admin views
│   │   ├── middleware/
│   │   │   ├── auth.js             # JWT protect + role authorize
│   │   │   └── errorHandler.js     # Global error handler
│   │   ├── models/
│   │   │   ├── User.js             # User schema (student + admin)
│   │   │   ├── Event.js            # Event schema
│   │   │   └── Registration.js     # Linking students to events
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── eventRoutes.js
│   │   │   ├── registrationRoutes.js
│   │   │   └── adminRoutes.js
│   │   ├── utils/
│   │   │   ├── generateToken.js    # JWT token generator
│   │   │   └── seedData.js         # Sample data seeder
│   │   └── server.js               # Express app entry point
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Footer.js
    │   │   ├── ProtectedRoute.js   # Route guard
    │   │   ├── EventCard.js
    │   │   └── Spinner.js
    │   ├── context/
    │   │   └── AuthContext.js      # Global auth state
    │   ├── pages/
    │   │   ├── auth/
    │   │   │   ├── Login.js
    │   │   │   └── Register.js
    │   │   ├── student/
    │   │   │   ├── Home.js
    │   │   │   ├── EventList.js
    │   │   │   ├── EventDetail.js
    │   │   │   └── MyRegistrations.js
    │   │   └── admin/
    │   │       ├── Dashboard.js
    │   │       ├── ManageEvents.js
    │   │       ├── EventForm.js    # Create + Edit (same form)
    │   │       └── Students.js
    │   ├── services/
    │   │   ├── api.js              # Axios instance
    │   │   ├── authService.js
    │   │   ├── eventService.js
    │   │   └── registrationService.js
    │   ├── utils/
    │   │   └── helpers.js
    │   ├── App.js                  # Routes setup
    │   ├── index.js                # React entry point
    │   └── index.css
    └── package.json
```

---

## Getting Started

### Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on port 27017)
- [Git](https://git-scm.com/)

### Step 1 — Clone the repository

```bash
git clone https://github.com/your-username/campus-event-management.git
cd campus-event-management
```

### Step 2 — Setup the Backend

```bash
cd backend
npm install
```

Configure environment variables — copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Your `.env` file should look like:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/campus_events
JWT_SECRET=campus_event_mgmt_secret_key_2024
JWT_EXPIRE=7d
NODE_ENV=development
```

### Step 3 — Seed the Database (optional but recommended)

This creates sample admin + student accounts and 5 events:

```bash
node src/utils/seedData.js
```

### Step 4 — Start the Backend

```bash
npm run dev
```

The API will start at `http://localhost:5000`

### Step 5 — Setup the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The React app will open at `http://localhost:3000`

---

## Demo Credentials

After running the seed script:

| Role    | Email                   | Password   |
|---------|-------------------------|------------|
| Admin   | admin@campus.com        | admin123   |
| Student | rahul@student.com       | student123 |
| Student | priya@student.com       | student123 |

---

## API Reference

### Base URL: `http://localhost:5000/api`

---

### Auth Routes (`/api/auth`)

| Method | Endpoint          | Access  | Description                        |
|--------|-------------------|---------|------------------------------------|
| POST   | `/auth/register`  | Public  | Register a new student             |
| POST   | `/auth/login`     | Public  | Login (student or admin)           |
| GET    | `/auth/me`        | Private | Get logged-in user's profile       |
| PUT    | `/auth/profile`   | Private | Update profile                     |

**Register Request Body:**
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@student.com",
  "password": "student123",
  "rollNumber": "BCA001",
  "department": "BCA",
  "phone": "9876543210"
}
```

**Login Request Body:**
```json
{
  "email": "admin@campus.com",
  "password": "admin123"
}
```

**Login Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "name": "Admin User",
    "email": "admin@campus.com",
    "role": "admin"
  }
}
```

---

### Event Routes (`/api/events`)

| Method | Endpoint       | Access       | Description                          |
|--------|----------------|--------------|--------------------------------------|
| GET    | `/events`      | Public       | Get all events (search, filter, page)|
| GET    | `/events/:id`  | Public       | Get single event by ID               |
| POST   | `/events`      | Admin only   | Create a new event                   |
| PUT    | `/events/:id`  | Admin only   | Update an event                      |
| DELETE | `/events/:id`  | Admin only   | Delete (soft) an event               |

**Query Parameters for GET `/events`:**

| Param    | Type   | Example             | Description              |
|----------|--------|---------------------|--------------------------|
| search   | string | `?search=tech`      | Text search              |
| category | string | `?category=Sports`  | Filter by category       |
| page     | number | `?page=2`           | Page number (default: 1) |
| limit    | number | `?limit=9`          | Items per page           |

**Create Event Request Body:**
```json
{
  "title": "Annual Tech Fest 2024",
  "description": "A grand technology celebration...",
  "category": "Technical",
  "date": "2024-12-20",
  "time": "09:00 AM",
  "venue": "Main Auditorium",
  "totalSeats": 200,
  "tags": ["coding", "hackathon"]
}
```

---

### Registration Routes (`/api/registrations`)

| Method | Endpoint                   | Access        | Description                     |
|--------|----------------------------|---------------|---------------------------------|
| GET    | `/registrations/my`        | Student only  | Get my registrations            |
| POST   | `/registrations/:eventId`  | Student only  | Register for an event           |
| PUT    | `/registrations/:id/cancel`| Student only  | Cancel a registration           |

**Authentication Header (required for private routes):**
```
Authorization: Bearer <your_jwt_token>
```

---

### Admin Routes (`/api/admin`)

| Method | Endpoint                              | Access      | Description                       |
|--------|---------------------------------------|-------------|-----------------------------------|
| GET    | `/admin/stats`                        | Admin only  | Dashboard statistics              |
| GET    | `/admin/students`                     | Admin only  | All students (searchable)         |
| GET    | `/admin/events`                       | Admin only  | All events including inactive     |
| GET    | `/admin/events/:eventId/registrations`| Admin only  | Students for a specific event     |

---

## MongoDB Collections

### Users Collection
```js
{
  name: String,        // Student's full name
  email: String,       // Unique email (used for login)
  password: String,    // Hashed with bcrypt (never stored plain)
  role: String,        // "student" | "admin"
  rollNumber: String,  // e.g. BCA001
  department: String,  // e.g. BCA
  phone: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Events Collection
```js
{
  title: String,
  description: String,
  category: String,      // "Technical" | "Cultural" | "Sports" | ...
  date: Date,
  time: String,
  venue: String,
  totalSeats: Number,
  availableSeats: Number, // Updated on each registration/cancellation
  createdBy: ObjectId,    // Reference to User (admin)
  image: String,          // Optional image URL
  tags: [String],
  isActive: Boolean,      // false = soft deleted
  createdAt: Date
}
```

### Registrations Collection
```js
{
  student: ObjectId,     // Reference to User
  event: ObjectId,       // Reference to Event
  status: String,        // "registered" | "cancelled"
  registeredAt: Date,
  createdAt: Date
}
// Unique compound index: { student, event } — prevents duplicate registrations
```

---

## How It Works

### JWT Authentication Flow
1. Student registers → password is **hashed with bcrypt** before storing
2. Student logs in → server verifies password, returns a **JWT token**
3. Frontend stores token in **localStorage** and sends it in every request header as `Bearer <token>`
4. Backend `protect` middleware **verifies the token** on every protected route
5. `authorize('admin')` middleware then checks the user's **role**

### MongoDB Relationships
- `Registration.student` → references `User._id`
- `Registration.event` → references `Event._id`
- Using `.populate()` in Mongoose fetches the full document instead of just the ID

### Seat Management
When a student registers → `Event.availableSeats` decreases by 1 using MongoDB `$inc` operator (atomic, prevents race conditions).
When cancelled → `availableSeats` increases by 1.

### Aggregation Pipeline (Dashboard Stats)
The admin dashboard uses MongoDB's aggregation pipeline to:
1. Match only active registrations
2. Group by event or category
3. `$lookup` to join with the Events collection
4. Count and sort results

---

## Contributing

This is a learning project for BCA freshers. Feel free to fork, experiment, and improve it!

---

## License

MIT License — free to use for learning and projects.
