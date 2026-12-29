/**
 * MongoDB Connection Health Check Utility
 */
require('dotenv').config();
const mongoose = require('mongoose');

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

async function checkConnection() {
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
    const ping = await mongoose.connection.db.admin().ping();
    console.log('MongoDB ping result:', ping);
    console.log('Connected DB:', mongoose.connection.db.databaseName);
  } catch (err) {
    console.error('Connection failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

checkConnection();
