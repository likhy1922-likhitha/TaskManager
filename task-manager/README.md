# Task Manager

A simple full-stack task management app built with React and Node.js/Express.

## Stack

- **Frontend:** React (Create React App)
- **Backend:** Node.js + Express
- **Storage:** In-memory (no database required)

---

## Getting Started

### Prerequisites

- Node.js v16+ and npm

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd task-manager
```

### 2. Start the backend

```bash
cd backend
npm install
npm start
```

The API will be running at `http://localhost:3001`.

### 3. Start the frontend

In a separate terminal:

```bash
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000`.

> The frontend proxies API requests to port 3001 via the `"proxy"` field in `package.json`, so no extra config is needed.

---

## Running with Docker (optional)

```bash
docker-compose up --build
```

This starts both services. Frontend on port 3000, backend on port 3001.

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks. Accepts `?status=pending\|completed` |
| POST | `/tasks` | Create a task. Body: `{ "title": "..." }` |
| PATCH | `/tasks/:id` | Update a task. Body: `{ "completed": true }` or `{ "title": "..." }` |
| DELETE | `/tasks/:id` | Delete a task |

---

## Features

- Add, complete, and delete tasks
- Edit task titles (click Edit button or double-click the title)
- Filter by All / Pending / Completed
- Loading and error states handled throughout
- Basic input validation on both frontend and backend

---

## Project Structure

```
task-manager/
├── backend/
│   └── src/
│       ├── index.js          # Express app setup
│       ├── store.js          # In-memory data store
│       └── routes/
│           └── tasks.js      # Task route handlers
└── frontend/
    └── src/
        ├── App.js            # Root component, state management
        ├── api.js            # Fetch helpers
        └── components/
            ├── TaskForm.jsx  # New task input
            ├── TaskList.jsx  # Renders list of tasks
            ├── TaskItem.jsx  # Individual task row with edit/delete
            └── FilterBar.jsx # All/Pending/Completed filter tabs
```

---

## Assumptions & Trade-offs

**In-memory storage:** Tasks reset on server restart. The assignment said a database was optional, so I kept it simple. If persistence was needed, dropping in SQLite with `better-sqlite3` would be a straightforward swap — the store interface is isolated enough that it wouldn't touch the route handlers.

**No auth:** The assignment scope didn't mention it, so I left it out entirely rather than bolt on something half-baked.

**Filter counts:** When a filter is active, the badge counts reflect the currently visible tasks, not the global totals. This is a minor UX trade-off to avoid an extra API call on every toggle.

**Edit UX:** Completed tasks can't be edited — you'd need to uncheck them first. Felt like the right behavior but it's an assumption worth flagging.

**Error handling:** Errors surface inline (form-level or page-level) rather than in toasts. Kept it simple for scope.
