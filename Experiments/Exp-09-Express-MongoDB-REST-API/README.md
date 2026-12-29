# Experiment 9: REST API using Express & MongoDB

## Objective
Create a REST API using Express.js and MongoDB for managing student records:
- `POST /students` — Add a new student
- `GET /students` — Retrieve all students
- `PUT /students/:id` — Update a student by ID
- `DELETE /students/:id` — Delete a student

## Folder Structure
```text
Exp-09-Express-MongoDB-REST-API/
├── config/db.js
├── controllers/studentController.js
├── models/Student.js
├── routes/studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Setup & Run
```bash
cp .env.example .env
npm install
npm start
```
