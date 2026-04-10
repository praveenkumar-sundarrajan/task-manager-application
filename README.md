# Taskboard — Task Manager

A simple full-stack Task Manager built with **React** (frontend) and **Node.js / Express** (backend).

---

## Stack

| Layer    | Tech                          |
|----------|-------------------------------|
| Frontend | React 18, Vite                |
| Backend  | Node.js, Express              |
| Storage  | JSON file (persists on disk)  |
| Docker   | Multi-stage builds + Compose  |

---

## Project Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── index.js          # Express app entry point
│   │   ├── store.js          # In-memory + file-persisted task store
│   │   └── routes/
│   │       └── tasks.js      # All /tasks route handlers
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/tasks.js      # API client (fetch wrapper)
│   │   ├── hooks/useTasks.js # Data-fetching & mutation hook
│   │   ├── components/
│   │   │   ├── TaskForm.jsx  # Add-task form
│   │   │   ├── TaskItem.jsx  # Individual task row (toggle, edit, delete)
│   │   │   └── FilterBar.jsx # All / Active / Done filter
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── nginx.conf
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## Running Locally (recommended for development)

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Start the backend

```bash
cd backend
npm install
npm start          # runs on http://localhost:3001
# or for auto-reload:
npm run dev
```

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev        # runs on http://localhost:5173
```

Vite proxies all `/tasks` requests to `localhost:3001`, so no CORS config needed in dev.

Open **http://localhost:5173** in your browser.

---

## Running with Docker

### Prerequisites
- Docker & Docker Compose

```bash
docker-compose up --build
```

Open **http://localhost** in your browser.  
The API is available at **http://localhost:3001**.

Tasks are persisted in a named Docker volume (`task-data`) so they survive container restarts.

---

## API Reference

Base URL: `http://localhost:3001`

| Method | Endpoint      | Description                              |
|--------|---------------|------------------------------------------|
| GET    | /tasks        | List all tasks (optional `?filter=completed\|incomplete`) |
| POST   | /tasks        | Create a task `{ title: string }`        |
| PATCH  | /tasks/:id    | Update `{ completed?: boolean, title?: string }` |
| DELETE | /tasks/:id    | Delete a task                            |

### Response shape

```json
{ "data": { ... } }
```

Errors:

```json
{ "error": "human-readable message" }
```

---

## Features

**Core**
- View all tasks
- Add a task (with validation: non-empty, max 200 chars)
- Mark a task complete / incomplete
- Delete a task
- Loading and error states throughout

**Bonus (all implemented)**
- Filter by All / Active / Done
- Edit an existing task title (double-click or pencil icon)
- Persist tasks after refresh (JSON file storage)
- Docker setup with multi-stage builds and Compose

---

## Assumptions & Trade-offs

- **Storage**: JSON file storage was chosen over a database to keep setup simple and zero-dependency while still providing persistence (bonus requirement). For production, swapping `store.js` for a PostgreSQL or SQLite adapter would be straightforward.
- **Auth**: No authentication — the assignment scope didn't call for it.
- **Tests**: Skipped to stay within the 1–2 hour scope. The `store.js` module and route handlers are written to be easily unit-tested with Jest + Supertest.
- **State management**: Local `useState` in a custom hook (`useTasks`) is sufficient at this scale; no Redux/Zustand needed.
- **Error handling**: API errors surface in the UI; network failures are caught at the hook level and displayed inline.
- **Filter counts**: Counts shown in the filter bar reflect the currently loaded set (same-filter), which keeps the implementation simple without a secondary "all tasks" fetch.
