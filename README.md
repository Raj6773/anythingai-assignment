# Task Management API

## Setup Instructions

1. Clone the repository

2. Install dependencies:
   npm install

3. Create a `.env` file in the root directory and add:
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key

4. Start the backend server:
   npx nodemon server.js

5. Run the frontend:
   Open `frontend/index.html` in your browser

---

## Tech Stack

**Backend**

* Node.js
* Express.js
* MongoDB (Atlas)
* Mongoose
* JWT (Authentication)
* bcrypt (Password hashing)

**Frontend**

* HTML
* CSS
* JavaScript (Vanilla JS)

---

## API Endpoints

### Authentication

* POST /api/v1/auth/register → Register user
* POST /api/v1/auth/login → Login and get token

### Tasks

* POST /api/v1/tasks → Create task
* GET /api/v1/tasks → Get all tasks
* PUT /api/v1/tasks/:id → Update task
* DELETE /api/v1/tasks/:id → Delete task (admin only)

---

## Authentication Flow

1. User registers with email and password

2. Password is hashed using bcrypt before storing

3. User logs in with credentials

4. Server verifies user and returns JWT token

5. Token is sent in headers for protected routes:

   Authorization: Bearer <token>

6. Middleware verifies token and allows access

---

## Database Schema

### User

* name: String
* email: String
* password: String (hashed)
* role: String (user/admin)

### Task

* title: String
* description: String
* user: ObjectId (reference to User)

---

## Frontend Setup

The frontend is a simple interface built using HTML, CSS, and JavaScript.

Steps:

1. Open `frontend/index.html` in browser
2. Register a user
3. Login to receive token
4. Create tasks
5. Load tasks
6. Delete tasks (admin only)

The frontend communicates with backend APIs using fetch and includes the JWT token in request headers.

---

## Scalability Notes

* The application uses JWT, making it stateless and suitable for horizontal scaling
* Multiple server instances can be deployed behind a load balancer
* Database indexing can improve performance for large datasets
* Caching (e.g., Redis) can be added to reduce database load
* The modular structure allows easy transition to microservices architecture

---
