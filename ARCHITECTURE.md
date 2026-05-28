# REAL-TIME LEARNING PLATFORM ARCHITECTURE

## Overview

This project is a full-stack MERN real-time learning platform where students can:

- Complete lessons
- Take assessments
- Earn XP
- Maintain streaks
- Receive notifications
- View live leaderboard updates

The platform uses Socket.io for real-time communication between frontend and backend.

---

# Backend Architecture

## Technologies

- Node.js
- Express.js
- MongoDB
- Socket.io
- JWT Authentication

## Backend Flow

1. Client sends API request
2. Express route handles request
3. Controller processes business logic
4. MongoDB stores/retrieves data
5. Socket.io emits real-time events
6. Frontend updates instantly

---

# Frontend Architecture

## Technologies

- React.js
- Zustand
- Socket.io Client
- Axios

## Frontend Flow

1. React fetches API data
2. Zustand manages global state
3. Socket.io listens for live events
4. Components update automatically

---

# Real-Time Features

## Lesson Completion

When a lesson is completed:

- XP is updated
- Streak is updated
- Notification emitted
- Leaderboard refreshed instantly

## Assessment Submission

When assessment is submitted:

- Auto grading happens
- Score generated instantly
- XP updated
- Leaderboard updates live

---

# State Management

Zustand is used for:

- Notifications
- Leaderboard
- XP
- Streak
- User State

---

# Database Models

## User

- name
- email
- password
- xp
- streak
- level

## Lesson

- title
- content
- xpReward

## Assessment

- question
- options
- correctAnswer

## Progress

- userId
- completedLessons
- totalXP

## Notification

- userId
- message

---

# Performance Optimization

- Socket.io real-time updates
- Zustand lightweight state management
- Optimized API calls
- Modular architecture
- Scalable folder structure

---

# Future Improvements

- Redis caching
- Authentication middleware
- Multi-user rooms
- Admin dashboard
- Video lessons
- Deployment with Docker
