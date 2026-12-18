# Week 8 - Full-Stack Task Management Application

## Project Overview

This project is a full-stack task management application built with React, Node.js, Express.js, and MongoDB. Users can register, log in, and manage their personal tasks through a web-based dashboard.

## Technologies Used

- React and Vite
- React Router
- Axios
- Node.js and Express.js
- MongoDB Atlas and Mongoose
- JWT authentication
- bcryptjs

## Project Structure

- backend/ - REST API, authentication, database models, and routes.
- frontend/ - React user interface, login, registration, and task dashboard.
- README.md - Project setup and documentation.

## Database Setup

1. Create a MongoDB Atlas account.
2. Create a MongoDB cluster.
3. Create a database user.
4. Configure network access for your development machine.
5. Copy your MongoDB connection string.
6. Add the connection string to backend/.env.

## Environment Variables

Create a file named .env inside the backend folder:

PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_random_secret

Replace the example values with your own credentials. Never upload the actual .env file or share your database password or JWT secret.

A template is provided in backend/.env.example.

## Installation and Running

### Backend

Open a terminal:

    cd backend
    npm install
    npm run dev

The API runs at http://localhost:5001.

### Frontend

Open another terminal:

    cd frontend
    npm install
    npm run dev

The frontend runs at http://localhost:5173.

## Main Features

- User registration and login.
- JWT-based authentication.
- Protected task dashboard.
- Create, view, edit, and delete tasks.
- Mark tasks as completed.
- Display task descriptions and due dates.
- Loading indicators and API error notifications.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Log in |
| GET | /api/tasks | Retrieve tasks |
| POST | /api/tasks | Create a task |
| PUT/PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

Task endpoints require a valid JWT Authorization Bearer token.

## Security

Passwords are hashed using bcryptjs. Protected API routes verify JWT tokens. The frontend keeps the authentication token in application memory and sends it in the Authorization header. Environment variables protect database credentials and the JWT secret from being included in source code.

## Conclusion

This project demonstrates a full-stack application that integrates a React frontend, Express REST API, MongoDB database, and JWT authentication to provide secure task management functionality.
