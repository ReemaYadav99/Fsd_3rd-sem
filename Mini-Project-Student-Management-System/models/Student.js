const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    age: { type: Number, required: true, min: 16, max: 100 },
    course: { type: String, required: true, trim: true },
    year: { type: Number, required: true, min: 1, max: 4 },
    status: { type: String, enum: ['Active', 'Graduated', 'On Leave'], default: 'Active' },
    enrollmentDate: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

module.exports = mongoose.model('Student', studentSchema);
