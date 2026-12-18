# TaskFlow – Student Task Management System

A full-stack task manager for students built using the MERN stack. Users can register, sign in, create tasks, set priorities and due dates, search and filter tasks, mark tasks as completed, and delete tasks.

## Features

- User registration and login with hashed passwords.
- JWT-protected API routes.
- Create, read, update task status, and delete tasks.
- Per-user task privacy.
- Task title and description validation.
- Priority selection and due dates.
- Search and All / Pending / Completed filters.
- Responsive React interface.
- API error handling.

## Tech Stack

- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs
- **Tools:** VS Code, Code0, Git, GitHub

## Project Architecture

- `client/` – React frontend.
- `server/` – Node.js and Express backend.
- `server/src/models/` – MongoDB models.
- `server/src/routes/` – API routes.
- `server/src/middleware/` – Authentication middleware.
- `client/src/` – React components and frontend logic.

## Requirements

- Node.js 18 or newer.
- npm.
- MongoDB Atlas account or local MongoDB.

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/jashuchowdary750-hue/student-task-management-system.git
```

### 2. Open the project folder

```bash
cd student-task-management-system
```

### 3. Install dependencies

```bash
npm run install-all
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_private_secret
```

Replace the example values with your own credentials. Never upload `.env` to GitHub.

### 5. Start the backend

```bash
npm --prefix server run dev
```

### 6. Start the frontend

Open another terminal:

```bash
npm --prefix client run dev
```

### 7. Open the application

Frontend: http://localhost:5173

Backend: http://localhost:5000

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/tasks` | List user tasks |
| POST | `/api/tasks` | Create task |
| PATCH | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

Protected routes require JWT authentication.

## Testing Checklist

The following workflows should be tested before submission:

1. User registration.
2. Login with valid credentials.
3. Invalid email and password validation.
4. Task creation.
5. Task search and filtering.
6. Marking tasks as completed.
7. Task deletion.
8. User-specific task privacy.
9. MongoDB connection failure handling.

Note: This is a manual testing checklist, not a claim that all tests have passed.

## Code0 AI Tool Usage

Code0 was used during development to review the backend, database models, and frontend implementation.

| Activity | What Code0 Helped With | Independent Verification | Outcome |
|---|---|---|---|
| Backend/API Review | Reviewed API routes, JWT authentication, MongoDB connection, validation and error handling. | Inspected backend source files and reviewed suggestions. | Identified security and performance improvements. No files modified. |
| Database Review | Reviewed User and Task schemas, password handling, validation and indexes. | Inspected model files and route usage. | Identified database security and optimization improvements. No files modified. |
| Frontend Review | Reviewed React authentication, task operations, API integration and responsive UI. | Inspected App.jsx, API integration and CSS. | Identified login validation, session handling and UI improvements. No files modified. |

## Screenshots

Add genuine screenshots of the running application:

- Login Page
- Dashboard
- Add Task

## Known Limitations

- No password reset or email verification.
- JWT is stored in browser localStorage.
- No pagination or automated test suite.
- Due dates are displayed in the browser's local timezone.
- Further security testing is recommended before production deployment.

## Security

- Never upload `.env` files.
- Never expose MongoDB passwords or JWT secrets.
- Use environment variables for sensitive credentials.
- ## Screenshots

![Screenshot 1](Screenshot%202026-12-18%20151825.png)

![Screenshot 2](Screenshot%202026-12-18%20151903.png)

![Screenshot 3](Screenshot%202026-12-18%20151927.png)

![Screenshot 4](Screenshot%202026-12-18%20152026.png)

## Author

**Puchakayala Jashwanth**

MERN Stack Project – Student Task Management System.
