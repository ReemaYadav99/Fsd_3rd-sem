const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required.'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Student email is required.'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    age: {
      type: Number,
      required: [true, 'Student age is required.'],
      min: [18, 'Student age must be at least 18.'],
    },
    course: {
      type: String,
      required: [true, 'Course is required.'],
      trim: true,
    },
    enrollmentDate: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

module.exports = mongoose.model('Student', studentSchema);
