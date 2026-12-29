/**
 * Experiment 7: Create MongoDB database `studentDB` and collection `students`
 * Works with either local MongoDB or MongoDB Atlas via MONGO_URI in .env.
 */
require('dotenv').config();
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

async function setupDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    const db = mongoose.connection.db;

    const existing = await db.listCollections({ name: 'students' }).toArray();
    if (existing.length === 0) {
      await db.createCollection('students');
      console.log('Created collection "students" in database:', db.databaseName);
    } else {
      console.log('Collection "students" already exists in database:', db.databaseName);
    }

    const collections = await db.listCollections().toArray();
    console.log('Collections:', collections.map((c) => c.name));
  } catch (err) {
    console.error('MongoDB setup failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

setupDatabase();
