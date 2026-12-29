# CampusFlow — Student Management System (FSD Mini Project)

A full-stack **Student Management System (SMS)** built with **Node.js, Express.js, MongoDB (Mongoose)**, and a modern responsive **HTML/CSS/JS** dashboard.

> Inspired by Value-Added Experiments 11 & 12 of B.Tech III Semester FSD Workshop-I (`25VA351`).

## Features
- **Full CRUD REST API**: Create, read, update, and delete student records with duplicate roll-number/email validation.
- **Smart Dual Storage Mode**:
  - Connects to **MongoDB** (local or Atlas) when `MONGO_URI` is provided.
  - Automatically falls back to **local JSON persistence** (`data/students.json`) if MongoDB isn't configured or reachable — so the app runs immediately out of the box!
- **Modern Dashboard UI**:
  - Live KPI cards (Total Students, Active, Courses Offered, Average Age)
  - Real-time search & filters (Course, Year, Status)
  - Add / Edit modal with validation
  - Delete confirmation modal
  - Export to CSV
  - Dark / Light theme toggle
  - Active storage indicator pill
- **Docker Ready**: Includes `Dockerfile` and `docker-compose.yml` for one-command containerized deployment with MongoDB.

## Run Locally (No Setup Required)
```bash
npm install
npm start
```
Open `http://localhost:5050`.

## Run with MongoDB
1. Copy `.env.example` to `.env`
2. Set `MONGO_URI=mongodb://127.0.0.1:27017/studentDB` (or your MongoDB Atlas URI)
3. Start: `npm start`

## Run with Docker Compose
```bash
docker compose up --build
```

## REST API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | List students with stats & filters (`?search=&course=&year=&status=`) |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student record |
| DELETE | `/api/students/:id` | Delete a student record |
| GET | `/api/students/meta` | Active storage mode |
| GET | `/api/health` | Health check |

## Additional Endpoints & Features
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students/:id` | Fetch a single student profile |
| GET | `/api/students/stats` | Analytics breakdown by course, status, and year |
| POST | `/api/students/bulk` | Bulk import multiple student records |

- **Query parameters on `GET /api/students`:** `search`, `course`, `year`, `status`, `sortBy`, `order`, `page`, `limit`
- **Keyboard shortcuts:** `/` focuses search, `Esc` closes any open modal
- **Testing & Deployment:** `requests.http`, `postman_collection.json`, `sample_import.csv`, `verify.test.js`, and `render.yaml`
- **Run automated E2E tests:** `node verify.test.js`
