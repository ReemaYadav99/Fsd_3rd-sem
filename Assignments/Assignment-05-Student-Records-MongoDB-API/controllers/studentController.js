const mongoose = require('mongoose');
const Student = require('../models/Student');

// POST /students - Add a new student record (201 Created)
exports.addStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json({
      message: 'Student record created successfully.',
      data: student,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        error: `Duplicate email: "${req.body.email}" is already registered.`,
      });
    }
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(' ') });
    }
    return res.status(500).json({ error: err.message });
  }
};

// GET /students - Get all students (optional ?minAge=20)
exports.getAllStudents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge)) {
        return res.status(400).json({ error: 'Query parameter "minAge" must be a valid number.' });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter).sort({ enrollmentDate: -1 });
    return res.status(200).json({ count: students.length, data: students });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// GET /students/:id - Fetch a student by ID (404 if not found)
exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: `Invalid MongoDB ObjectId: "${id}".` });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ error: `Student with ID "${id}" not found.` });
    }
    return res.status(200).json({ data: student });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// PUT /students/:id - Update a student's age or details (using $set)
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: `Invalid MongoDB ObjectId: "${id}".` });
    }

    const updated = await Student.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ error: `Student with ID "${id}" not found.` });
    }
    return res.status(200).json({
      message: 'Student record updated successfully.',
      data: updated,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Duplicate email: this email is already registered.' });
    }
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(' ') });
    }
    return res.status(500).json({ error: err.message });
  }
};

// DELETE /students/:id - Delete a student from the database
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: `Invalid MongoDB ObjectId: "${id}".` });
    }

    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: `Student with ID "${id}" not found.` });
    }
    return res.status(200).json({
      message: 'Student record deleted successfully.',
      data: deleted,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
