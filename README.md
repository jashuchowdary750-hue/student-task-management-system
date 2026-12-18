# TaskFlow – Student Task Management System

A full-stack task manager for students. Users can register, sign in, create tasks, set priority and due dates, search/filter tasks, mark work completed and delete tasks.

## Features
- User registration and login with hashed passwords.
- JWT-protected API routes.
- Create, read, update (completion/status) and delete tasks.
- Per-user task privacy: users can access only their own tasks.
- Task title/description validation, priority selection and due dates.
- Search plus All / Pending / Completed filters.
- Responsive React interface and API error messages.

## Tech stack and architecture
- **MongoDB + Mongoose:** stores users and tasks.
- **Express + Node.js:** REST API, validation and authentication.
- **React + Vite:** browser interface.
- **JWT + bcryptjs:** signed sessions and password hashing.
- `server/src/models` contains database models; `server/src/routes` contains API endpoints; `server/src/middleware` contains authentication; `client/src` contains React UI and API client.

## Requirements
- Node.js 18 or newer and npm.
- MongoDB running locally, or a MongoDB Atlas connection string.

## Setup
1. Extract the project and open a terminal in the `student-task-manager` folder.
2. Install root helper dependency:
   ```bash
   npm install
   ```
3. Install backend and frontend dependencies:
   ```bash
   npm run install-all
   ```
4. Create `server/.env` by copying `server/.env.example`. Set `MONGODB_URI` and replace `JWT_SECRET` with a long random secret.
5. (Optional) Create `client/.env` from `client/.env.example` if your API is not at `http://localhost:5000/api`.
6. Start MongoDB.
7. Run both applications:
   ```bash
   npm run dev
   ```
8. Open `http://localhost:5173`. The API health check is at `http://localhost:5000/api/health`.

## API overview
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Get current user (JWT required) |
| GET | `/api/tasks` | List current user's tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update task fields/status |
| DELETE | `/api/tasks/:id` | Delete a task |

For protected endpoints, send `Authorization: Bearer <token>`.

## Testing checklist
Run through these checks manually in a browser:
1. Register with valid details; confirm a user is created in MongoDB.
2. Try a password shorter than 8 characters and an invalid email; confirm validation.
3. Log in with the new account; refresh the page and confirm the session is restored.
4. Create a task with title, priority and due date; confirm it appears in the list.
5. Search for the task and use the Pending / Completed filters.
6. Mark it completed, then pending again.
7. Delete the task and confirm it disappears.
8. Register a second account and confirm it cannot see the first account's tasks.
9. Stop MongoDB and confirm the API reports a connection failure rather than silently starting.

**Important:** These are test steps, not a claim that automated tests have already been run. Execute them locally before submission and record the actual result.

## Code0 development activity record (complete this honestly)
The assessment requires actual use of the Code0 VS Code extension. Install it from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0), open this project in VS Code, and use it during development. Do not claim activities you did not perform. Fill in 3–5 entries after using Code0:

| Activity | What I asked Code0 to help with | What I independently checked | Final outcome |
|---|---|---|---|
| 1. Backend/API review | [Fill in your real prompt and activity] | [Inspect route, test request/response] | [Actual result] |
| 2. Database/model review | [Fill in your real prompt and activity] | [Check schema and MongoDB documents] | [Actual result] |
| 3. Frontend debugging | [Fill in your real prompt and activity] | [Reproduce issue in browser and inspect console] | [Actual result] |
| 4. Validation/security review | [Optional: real activity] | [Test invalid input and protected routes] | [Actual result] |
| 5. README/code quality | [Optional: real activity] | [Run setup from a clean terminal] | [Actual result] |

## Screenshots / demo
Add your own screenshots after running the app:
- `docs/screenshots/login.png`
- `docs/screenshots/dashboard.png`
- `docs/screenshots/add-task.png`

Do not add screenshots until they show the application running on your machine.

## Known limitations
- No password reset or email verification.
- JWT is stored in browser localStorage; a production deployment should consider secure, httpOnly cookies and additional CSRF/security controls.
- No pagination or automated test suite is included.
- Due dates are displayed in the browser's local timezone.
- This starter assessment project should receive a full security review before production use.

## Before publishing to GitHub
- Never commit `.env`, passwords, tokens or database credentials.
- Run the setup and testing checklist.
- Complete the Code0 activity table with your real work.
- Add genuine screenshots and push the source to a **public** repository.
| Activity | What Code0 helped with | Independent verification | Outcome |
|---|---|---|---|
| Backend/API Review | Reviewed API routes, JWT authentication, MongoDB connection, validation and error handling. | Inspected backend source files and reviewed suggested issues. | Identified security and performance improvements. No files modified. |
| Activity | Code0 assistance | Verified | Outcome |
|---|---|---|---|
| Database Review | Reviewed User and Task schemas, password handling, validation and indexes. | Inspected model files and route usage. | Identified security and database optimization improvements. |
| Activity | Code0 assistance | Independent verification | Outcome |
|---|---|---|---|
| Frontend Review | Reviewed React authentication, task operations, API integration and responsive UI. | Inspected App.jsx, API integration and CSS. | Identified login validation, session handling and UI improvements. |
