/**
 * Experiment 8: MongoDB CRUD Operations on `studentDB.students`
 * 1. Insert 5 student records
 * 2. Find all students older than 20 ($gt: 20)
 * 3. Update a student's age using $set
 * 4. Delete one student
 */
require('dotenv').config();
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String,
  email: String,
});

const Student = mongoose.model('Student', studentSchema, 'students');

async function runCRUD() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB:', mongoose.connection.db.databaseName);

    // Clean start for repeatable lab demo
    await Student.deleteMany({});

    // 1. Insert 5 student records
    const inserted = await Student.insertMany([
      { name: 'Roshani Singh', age: 20, course: 'B.Tech CSE', email: 'roshani@example.com' },
      { name: 'Aarav Sharma', age: 22, course: 'B.Tech IT', email: 'aarav@example.com' },
      { name: 'Priya Verma', age: 19, course: 'B.Tech ECE', email: 'priya@example.com' },
      { name: 'Kabir Mehta', age: 23, course: 'B.Tech CSE', email: 'kabir@example.com' },
      { name: 'Ananya Gupta', age: 21, course: 'B.Tech AI', email: 'ananya@example.com' },
    ]);
    console.log(`\n[INSERT] Inserted ${inserted.length} student records.`);

    // 2. Find all students older than 20
    const olderThan20 = await Student.find({ age: { $gt: 20 } }).lean();
    console.log('\n[FIND] Students older than 20:');
    console.table(olderThan20.map(({ name, age, course }) => ({ name, age, course })));

    // 3. Update a student's age using $set
    const updateResult = await Student.updateOne(
      { name: 'Roshani Singh' },
      { $set: { age: 21 } }
    );
    console.log(`\n[UPDATE] Matched: ${updateResult.matchedCount}, Modified: ${updateResult.modifiedCount}`);
    const updated = await Student.findOne({ name: 'Roshani Singh' }).lean();
    console.log('Updated Record:', { name: updated.name, age: updated.age, course: updated.course });

    // 4. Delete one student
    const deleteResult = await Student.deleteOne({ name: 'Priya Verma' });
    console.log(`\n[DELETE] Deleted count: ${deleteResult.deletedCount}`);

    const remaining = await Student.find().lean();
    console.log('\n[FINAL] Remaining students:');
    console.table(remaining.map(({ name, age, course }) => ({ name, age, course })));
  } catch (err) {
    console.error('MongoDB CRUD error:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

runCRUD();
