const mongoose = require('mongoose');
const Student = require('../models/Student');

// POST /students - Add a new student
exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json({ message: 'Student created', data: student });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'A student with this email already exists.' });
    }
    return res.status(400).json({ error: err.message });
  }
};

// GET /students - Retrieve all students
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json({ count: students.length, data: students });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// PUT /students/:id - Update a student by ID
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid student ID format.' });
    }
    const updated = await Student.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    return res.status(200).json({ message: 'Student updated', data: updated });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'A student with this email already exists.' });
    }
    return res.status(400).json({ error: err.message });
  }
};

// DELETE /students/:id - Delete a student by ID
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid student ID format.' });
    }
    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    return res.status(200).json({ message: 'Student deleted', data: deleted });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
