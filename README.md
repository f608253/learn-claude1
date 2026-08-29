# Calendar Application

A full-stack calendar application with a React frontend and Express/SQLite backend. Users can view, create, edit, and delete calendar events through an interactive FullCalendar UI.

## Features

- View events in Month, Week, Day, and List views
- Add new events by clicking a date or using the "Add Event" button
- Edit existing events by clicking on them
- Delete events
- Customize event color and description
- Toggle all-day events
- RESTful API for full CRUD operations on events

## Tech Stack

**Frontend:**
- React 18
- Vite
- FullCalendar (dayGrid, timeGrid, list, interaction plugins)
- Axios

**Backend:**
- Node.js
- Express.js
- SQLite3
- CORS

## Project Structure

```
.
├── client/                  # React frontend
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── components/
│       │   ├── App.jsx
│       │   ├── Calendar.jsx
│       │   ├── EventModal.jsx
│       │   └── Toolbar.jsx
│       └── services/
│           └── api.js
├── server/                  # Express backend
│   ├── server.js
│   ├── events.db            # SQLite database (auto-created)
│   ├── package.json
│   ├── db/
│   │   ├── database.js
│   │   └── schema.sql
│   ├── routes/
│   │   └── events.js
│   └── middleware/
│       └── errorHandler.js
└── artifacts/               # Additional project artifacts
```

## Prerequisites

- Node.js (v14 or higher recommended)
- npm

## Installation

Install dependencies for both client and server:

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

## Running the Application

You'll need two terminal windows — one for the server, one for the client.

**Terminal 1 — Start the backend:**

```bash
cd server
npm run dev
```

The server runs on `http://localhost:3001` by default (configurable via the `PORT` environment variable). The SQLite database is created automatically on first run.

**Terminal 2 — Start the frontend:**

```bash
cd client
npm run dev
```

The Vite dev server runs on `http://localhost:5173`. Open this URL in your browser to use the app.

## API Endpoints

Base URL: `http://localhost:3001/api`

| Method | Endpoint           | Description           |
|--------|--------------------|-----------------------|
| GET    | `/health`          | Health check          |
| GET    | `/events`          | Get all events        |
| POST   | `/events`          | Create a new event    |
| GET    | `/events/:id`      | Get a single event    |
| PUT    | `/events/:id`      | Update an event       |
| DELETE | `/events/:id`      | Delete an event       |

### Event Schema

```json
{
  "id": 1,
  "title": "Team Meeting",
  "start": "2026-08-29T10:00:00.000Z",
  "end": "2026-08-29T11:00:00.000Z",
  "allDay": 0,
  "description": "Weekly sync",
  "color": "#3788d8",
  "created_at": "2026-08-29T09:00:00.000Z",
  "updated_at": "2026-08-29T09:00:00.000Z"
}
```

`allDay` is an integer (`0` or `1`) when stored in SQLite. The client converts this to a boolean for display.

## Development

**Backend development with auto-reload:**

```bash
cd server
npm run dev   # uses nodemon
```

**Frontend development:**

```bash
cd client
npm run dev   # Vite HMR
```

**Production build (frontend):**

```bash
cd client
npm run build
```

The production assets are written to `client/dist/`.

## Database

The application uses SQLite. The database file (`server/events.db`) is created automatically when the server starts, and the schema is initialized from `server/db/schema.sql`. The schema creates an `events` table with the following columns:

- `id` (INTEGER PRIMARY KEY AUTOINCREMENT)
- `title` (TEXT NOT NULL)
- `start` (DATETIME NOT NULL)
- `end` (DATETIME NOT NULL)
- `allDay` (INTEGER DEFAULT 0)
- `description` (TEXT)
- `color` (TEXT)
- `created_at` (DATETIME DEFAULT CURRENT_TIMESTAMP)
- `updated_at` (DATETIME DEFAULT CURRENT_TIMESTAMP)

To reset the database, stop the server and delete `server/events.db`. It will be recreated on the next server start.

## Environment Variables

The server uses `dotenv`. Create a `.env` file in the `server/` directory to override defaults:

```
PORT=3001
NODE_ENV=development
```

## License

ISC
