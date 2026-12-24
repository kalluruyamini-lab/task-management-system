# Task Management System API

A RESTful Task Management API built using **Node.js, Express.js, and MongoDB**. This project helps users create, view, update, delete, search, and manage tasks efficiently.

## 🚀 Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman
- JavaScript

## 📁 Project Structure

```text
Task-Management-System/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## ✨ Features

- Create a new task
- Retrieve all tasks
- Retrieve a task by ID
- Update task details
- Delete a task
- Filter tasks by status
- Filter tasks by priority
- Search tasks by title
- Sort tasks
- View task statistics
- MongoDB database integration

## 📋 Task Fields

| Field | Description |
|---|---|
| title | Task title (required) |
| description | Task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Task due date |
| timestamps | Created and updated dates |

## ⚙️ Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/kakumurimounika3-sketch/Task-Management-System.git
```

**2. Navigate to the project folder**

```bash
cd Task-Management-System
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own Atlas connection string.

**5. Start the server**

```bash
npm run dev
```

Server runs at:

```text
http://localhost:5000
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks
