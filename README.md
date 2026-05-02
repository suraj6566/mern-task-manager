# MERN Task Manager

A simple full-stack Task Manager application built using the MERN stack.
Users can register, log in, and manage their own tasks securely.

---

## Tech Stack

* MongoDB (Mongoose)
* Express
* React (Vite)
* Node.js
* Axios
* JWT
* bcryptjs

---

## Features

* User Registration and Login
* JWT-based Authentication
* Password hashing using bcrypt
* Protected routes (only authenticated users can access tasks)
* Create, Read, Update, Delete tasks
* Each task is linked to the logged-in user
* Basic form validation
* Token stored in localStorage
* API rate limiting added
* Clean MVC structure (backend)

---

## Setup

### Backend

cd backend
npm install
npm start

### Frontend

cd frontend
npm install
npm start

---

## API Routes

### Auth

POST /api/auth/register
POST /api/auth/login

### Tasks (Protected)

GET /api/tasks
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id

---

## Security

* Passwords are hashed using bcrypt
* JWT is used for authentication
* Protected API routes using middleware
* Environment variables used for sensitive data

---

## Notes

Theory answers are included in THEORY.md


## Author

Suraj Giri