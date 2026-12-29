const mongoose = require('mongoose');

let storageMode = 'json';

async function initDatabase() {
  const uri = process.env.MONGO_URI && process.env.MONGO_URI.trim();
  if (!uri) {
    console.log('[DB] MONGO_URI not set. Using local JSON file storage (data/students.json).');
    storageMode = 'json';
    return storageMode;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
    storageMode = 'mongodb';
    console.log(`[DB] Connected to MongoDB: ${mongoose.connection.host}/${mongoose.connection.name}`);
  } catch (err) {
    storageMode = 'json';
    console.warn(`[DB] MongoDB unavailable (${err.message}). Falling back to local JSON storage.`);
  }
  return storageMode;
}

function getStorageMode() {
  return storageMode;
}

module.exports = { initDatabase, getStorageMode };
