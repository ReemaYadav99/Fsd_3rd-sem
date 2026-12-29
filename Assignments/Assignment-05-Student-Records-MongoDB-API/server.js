require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Student Records REST API with MongoDB (Assignment 5)',
    routes: [
      'POST   /students',
      'GET    /students (supports ?minAge=20)',
      'GET    /students/:id',
      'PUT    /students/:id',
      'DELETE /students/:id',
    ],
  });
});

app.use('/students', studentRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found.` });
});

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Student Records API running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  }
}

start();
