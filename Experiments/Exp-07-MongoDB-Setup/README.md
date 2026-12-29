# Experiment 7: MongoDB Installation & `studentDB.students` Setup

## Objective
Install MongoDB locally (or configure MongoDB Atlas) and create a database named `studentDB` with a collection named `students`.

## Option A: Local MongoDB (`mongosh`)
1. Install MongoDB Community Server & MongoDB Shell (`mongosh`).
2. Start the MongoDB service (`mongod` or Windows Service `MongoDB`).
3. Run the script:
   ```bash
   mongosh setup_studentDB.js
   ```

## Option B: MongoDB Atlas (Cloud)
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a database user and whitelist your IP.
3. Copy `.env.example` to `.env` and set your Atlas URI:
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/studentDB?retryWrites=true&w=majority
   ```
4. Run the Node.js script:
   ```bash
   npm install
   npm start
   ```
