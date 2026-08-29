# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Build

- **Client** (`client/`): `npm run build` — Vite builds the React frontend to `client/dist/`
- **Server** (`server/`): No build step; Node.js runs directly from source (`npm start` or `npm dev` with nodemon)
- **Full project**: Both client and server can be built/developed independently

### Lint

- No dedicated lint configuration exists in this project. Individual files follow standard JavaScript/React conventions. Run `npx eslint .` if ESLint is installed, or rely on the editor's built-in linting.

### Test

- No test suite is configured. Neither `client/` nor `server/` has test files or test scripts in `package.json`.
- To add tests: set up a test framework (e.g., Jest/Vitest for the frontend, Supertest/AVA for the backend) and add appropriate scripts to each `package.json`.

### Single test

- Not applicable — no test infrastructure is present.

### Development

- **Server**: `cd server && npm run dev` — starts nodemon-watched Express server on `PORT` env var (default 3001)
- **Client**: `cd client && npm run dev` — starts Vite dev server at `http://localhost:5173`
- **Both concurrently**: Run the two commands in separate terminals, or use a task runner

### Database

- The SQLite database is at `server/events.db`. It is initialized from `server/db/schema.sql` on server startup (`db.init()`).
- To reset/recreate the database: delete `server/events.db` and restart the server, which will re-run the schema initialization.

## Architecture

This is a full-stack calendar application with a clear client-server separation:

### Backend (`server/`)

- **Express.js** API server running on port 3001 (configurable via `PORT` env var)
- **SQLite3** database via the `sqlite3` npm package
- **Database schema** defined in `server/db/schema.sql` — creates an `events` table with columns: `id`, `title`, `start`, `end`, `allDay`, `description`, `color`, `created_at`, `updated_at`
- **REST endpoints** under `/api/events`:
  - `GET /api/events` — list all events
  - `POST /api/events` — create a new event
  - `GET /api/events/:id` — get a single event
  - `PUT /api/events/:id` — update an event
  - `DELETE /api/events/:id` — delete an event
  - `GET /api/health` — health check endpoint
- **Middleware**: CORS enabled, JSON body parsing, centralized error handling in `server/middleware/errorHandler.js`
- **DB layer** (`server/db/database.js`): wraps `sqlite3` Database object, exposes `db`, `init()`, and `getDb()` for reuse across routes

### Frontend (`client/`)

- **React 18** with Vite dev server
- **FullCalendar** (v6) for the calendar UI, using four plugins: dayGrid, timeGrid, list, and interaction
- **Component hierarchy**:
  - `App` (root) — holds global state (events, modal open/close, selected event/date), renders `Toolbar` and `Calendar`
  - `Calendar` — FullCalendar wrapper; manages local form state for add/edit; handles date clicks, event clicks, submit
  - `Toolbar` — simple controls: view selector dropdown and "Add Event" button
  - `EventModal` — form for adding/editing an event with fields: title, start/end datetime, all-day toggle, color picker, description
- **API service** (`client/src/services/api.js`): axios instance pointing at `http://localhost:3001/api`, with `fetchEvents`, `createEvent`, `updateEvent`, `deleteEvent` functions
- **Data flow**: Server API → `apiClient` → component state (via `useEffect` in `App`) → `Calendar` → `EventModal`; form submissions flow back up via `onSubmit` callbacks

### Key State Management

- React `useState` for all UI state (events list, modal visibility, selected event, form data, dates)
- `useEffect` in `App` loads events on mount
- Form data passes down through props: `EventModal` receives `formData`, `startDate`, `endDate` from `Calendar`, and callbacks `onChange`, `onSubmit`, `onCheckboxChange`
- Selected event/date info flows from `App` → `Calendar` → `EventModal`

### File Conventions

- All source files use consistent naming: `PascalCase` for components, `camelCase` for utilities and services
- Component files are in `client/src/components/`
- Utility/service files are in `client/src/services/`
- Server routes in `server/routes/`, middleware in `server/middleware/`, DB in `server/db/`
- SQLite schema in `server/db/schema.sql` (raw SQL)
- No CSS files — all styling is inline via JS `style` objects (Tailwind-free)