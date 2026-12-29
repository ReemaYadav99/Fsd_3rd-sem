# Experiment 8: MongoDB CRUD Operations (`studentDB.students`)

## Objective
Perform the following operations on `studentDB.students`:
1. Insert 5 student records.
2. Find all students older than 20 (`$gt: 20`).
3. Update a student's age using `$set`.
4. Delete one student.

## How to Run
- **Using `mongosh`:**
  ```bash
  mongosh crud_queries.js
  ```
- **Using Node.js & Mongoose:**
  Copy `.env.example` to `.env` (update `MONGO_URI` for Atlas if needed), then:
  ```bash
  npm install
  npm start
  ```
