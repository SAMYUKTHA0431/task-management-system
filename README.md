# Task Management System

## Project Overview

The Task Management System is a RESTful API application developed using Node.js, Express.js, and MongoDB. It helps users create, manage, update, delete, search, and organize tasks efficiently.

## Features

- Create new tasks.
- View all tasks.
- View individual tasks by ID.
- Update existing tasks.
- Delete tasks.
- Search tasks by title.
- Filter tasks by status, priority, and category.
- Sort tasks by creation date.
- Pagination support.
- Task statistics dashboard API.
- Overdue task tracking.
- Input validation and error handling.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- dotenv
- CORS
- Nodemon

## Project Structure

```text
task-management-system/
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
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd task-management-system
```

3. Install dependencies:

```bash
npm install
```

4. Configure the `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_management_db
```

5. Start the development server:

```bash
npm run dev
```

Server runs at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

## Filtering, Searching and Pagination

Examples:

Search tasks:

`GET /api/tasks?search=React`

Filter by status:

`GET /api/tasks?status=Pending`

Filter by priority:

`GET /api/tasks?priority=High`

Filter by category:

`GET /api/tasks?category=Education`

Pagination:

`GET /api/tasks?page=1&limit=2`

Sort tasks:

`GET /api/tasks?sortBy=createdAt&order=desc`

Task statistics:

`GET /api/tasks/stats`

## Task Fields

- **title:** Task title (required).
- **description:** Task description.
- **status:** Pending, In Progress, or Completed.
- **priority:** Low, Medium, or High.
- **category:** Work, Personal, Education, Health, or Shopping.
- **dueDate:** Task deadline.
- **createdAt:** Task creation date.
- **updatedAt:** Last updated date.

## Database

MongoDB is used as the database, and Mongoose is used for schema definition and database operations.

Database name: `task_management_db`

Collection name: `tasks`

## Error Handling

The application includes centralized error handling for:

- Missing required fields.
- Invalid task IDs.
- Mongoose validation errors.
- Duplicate field errors.
- Server errors.

## Future Enhancements

- User registration and login.
- JWT authentication.
- Role-based access control.
- Interactive React frontend.
- Task reminders and notifications.
- Dashboard with charts and analytics.

## Author

Developed as a Task Management System project using the MERN-related backend technologies.
