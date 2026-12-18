
# Database Setup Guide

## 1. Database Overview

This project uses MongoDB Atlas as its cloud database. The backend connects to MongoDB through Mongoose.

## 2. Configure MongoDB Atlas

1. Sign in to MongoDB Atlas.
2. Create or select a cluster.
3. Create a database user with a username and password.
4. Configure Network Access to allow your development machine to connect.
5. Copy the MongoDB connection string.

## 3. Configure Environment Variables

Inside the backend folder, create a `.env` file using the following format:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Replace the example values with your own credentials. Never upload the actual `.env` file or expose your database password or JWT secret publicly.

## 4. Database Initialization

The application uses Mongoose to connect to MongoDB. The required collections and documents are created automatically when users register and create tasks.

No manual SQL scripts are required.

## 5. Start the Backend

Run these commands from the backend directory:

```bash
npm install
npm run dev
```

When the connection succeeds, the terminal displays a MongoDB connection confirmation and the server port.

## 6. Security Notes

- Keep database credentials private.
- Use a strong, unique JWT secret.
- Keep `.env` excluded from Git.
- Use `.env.example` to document the required environment variables.
