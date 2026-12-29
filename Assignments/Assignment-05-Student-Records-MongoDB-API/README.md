# Assignment 5: Student Records REST API with MongoDB

Persistent Student Record Management REST API using **Node.js, Express.js, and MongoDB (Mongoose)** with clean MVC structure, ObjectId validation, and duplicate email protection.

## Project Structure
```text
Assignment-05-Student-Records-MongoDB-API/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Student Schema
- `name`: String (Required)
- `email`: String (Required, Unique)
- `age`: Number (Required, min: 18)
- `course`: String (Required)
- `enrollmentDate`: Date (Default: `Date.now`)

## Routes
| Method | Route | Operation |
|--------|-------|-----------|
| POST | `/students` | Add a new student record (`201 Created`) |
| GET | `/students` | Get all students (optional `?minAge=20`) |
| GET | `/students/:id` | Fetch a student by ID (`404` if not found) |
| PUT | `/students/:id` | Update a student's details using `$set` |
| DELETE | `/students/:id` | Delete a student from the database |

## Setup & Run
1. Copy `.env.example` to `.env` and configure your local or MongoDB Atlas URI.
2. Install dependencies & start:
   ```bash
   npm install
   npm start
   ```
