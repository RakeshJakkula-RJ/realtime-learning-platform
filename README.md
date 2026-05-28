# Real-Time Learning Platform

## MERN Full Stack Developer Assessment

This project is a real-time learning platform built using the MERN stack.

---

# Features

- Real-time learning system
- Socket.io integration
- Auto-graded assessments
- XP and streak system
- Live leaderboard
- Real-time notifications
- Zustand state management
- Confetti celebration animation

---

# Tech Stack

## Frontend

- React.js
- Zustand
- Socket.io Client
- Axios

## Backend

- Node.js
- Express.js
- MongoDB
- Socket.io

---

# Installation

## Backend

```bash
cd backend
npm install
npm run dev
```

## Seed Database

```bash
node seed/seedData.js
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

# API Routes

## Auth

POST /api/auth/register

## Lessons

GET /api/lessons
POST /api/lessons/complete

## Assessments

GET /api/assessments
POST /api/assessments/submit

## Leaderboard

GET /api/leaderboard

## Notifications

GET /api/notifications

---

# Real-Time Events

- notification
- leaderboard-update

---

# Author

Rakesh Jakkula
