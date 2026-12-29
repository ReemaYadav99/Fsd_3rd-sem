const mongoose = require('mongoose');
const Student = require('../models/Student');
const { getStorageMode } = require('../config/db');
const jsonStore = require('../config/jsonStore');

function validatePayload(body, isUpdate = false) {
  const errors = [];
  if (!isUpdate || body.rollNo !== undefined) {
    if (!body.rollNo || !String(body.rollNo).trim()) errors.push('Roll number is required.');
  }
  if (!isUpdate || body.name !== undefined) {
    if (!body.name || !String(body.name).trim()) errors.push('Name is required.');
  }
  if (!isUpdate || body.email !== undefined) {
    const email = String(body.email || '').trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('A valid email address is required.');
    }
  }
  if (!isUpdate || body.age !== undefined) {
    const age = Number(body.age);
    if (Number.isNaN(age) || age < 16 || age > 100) {
      errors.push('Age must be between 16 and 100.');
    }
  }
  if (!isUpdate || body.course !== undefined) {
    if (!body.course || !String(body.course).trim()) errors.push('Course is required.');
  }
  if (!isUpdate || body.year !== undefined) {
    const year = Number(body.year);
    if (Number.isNaN(year) || year < 1 || year > 4) {
      errors.push('Year must be between 1 and 4.');
    }
  }
  if (body.status !== undefined && !['Active', 'Graduated', 'On Leave'].includes(body.status)) {
    errors.push('Status must be Active, Graduated, or On Leave.');
  }
  return errors;
}

exports.getMeta = async (req, res) => {
  res.json({ storageMode: getStorageMode() });
};

exports.getStats = async (req, res) => {
  try {
    const students = getStorageMode() === 'mongodb'
      ? await Student.find().lean()
      : jsonStore.readAll();

    const byCourse = {};
    const byStatus = {};
    const byYear = {};
    for (const s of students) {
      byCourse[s.course] = (byCourse[s.course] || 0) + 1;
      byStatus[s.status] = (byStatus[s.status] || 0) + 1;
      byYear[`Year ${s.year}`] = (byYear[`Year ${s.year}`] || 0) + 1;
    }

    return res.json({
      storageMode: getStorageMode(),
      total: students.length,
      byCourse,
      byStatus,
      byYear,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    if (getStorageMode() === 'mongodb') {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid student ID format.' });
      }
      const student = await Student.findById(id).lean();
      if (!student) return res.status(404).json({ error: 'Student not found.' });
      return res.json({ data: student });
    }
    const student = jsonStore.readAll().find((s) => s._id === id);
    if (!student) return res.status(404).json({ error: 'Student not found.' });
    return res.json({ data: student });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const {
      search = '',
      course = '',
      year = '',
      status = '',
      sortBy = 'enrollmentDate',
      order = 'desc',
    } = req.query;
    const q = search.trim().toLowerCase();

    let students;
    if (getStorageMode() === 'mongodb') {
      students = await Student.find().sort({ enrollmentDate: -1 }).lean();
    } else {
      students = jsonStore
        .readAll()
        .sort((a, b) => new Date(b.enrollmentDate) - new Date(a.enrollmentDate));
    }

    const filtered = students.filter((s) => {
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.rollNo.toLowerCase().includes(q) ||
        s.course.toLowerCase().includes(q);
      const matchesCourse = !course || s.course === course;
      const matchesYear = !year || Number(s.year) === Number(year);
      const matchesStatus = !status || s.status === status;
      return matchesSearch && matchesCourse && matchesYear && matchesStatus;
    });

    const allowedSortFields = new Set(['rollNo', 'name', 'course', 'year', 'age', 'status', 'enrollmentDate']);
    const field = allowedSortFields.has(sortBy) ? sortBy : 'enrollmentDate';
    const dir = order === 'asc' ? 1 : -1;
    filtered.sort((a, b) => {
      if (field === 'enrollmentDate') return (new Date(a[field]) - new Date(b[field])) * dir;
      if (field === 'age' || field === 'year') return (Number(a[field]) - Number(b[field])) * dir;
      return String(a[field] || '').localeCompare(String(b[field] || '')) * dir;
    });

    const total = students.length;
    const activeCount = students.filter((s) => s.status === 'Active').length;
    const courses = [...new Set(students.map((s) => s.course))].sort();
    const avgAge = total ? (students.reduce((sum, s) => sum + Number(s.age), 0) / total).toFixed(1) : '0.0';

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || filtered.length || 10));
    const totalFiltered = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalFiltered / limit));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * limit;
    const paginated = filtered.slice(start, start + limit);

    return res.json({
      storageMode: getStorageMode(),
      stats: { total, activeCount, coursesCount: courses.length, avgAge, courses },
      pagination: { page: safePage, limit, totalItems: totalFiltered, totalPages },
      data: paginated,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.bulkImportStudents = async (req, res) => {
  try {
    const list = Array.isArray(req.body.students) ? req.body.students : [];
    if (!list.length) {
      return res.status(400).json({ error: 'Provide a non-empty "students" array.' });
    }

    const inserted = [];
    const skipped = [];
    for (const item of list) {
      const errors = validatePayload(item, false);
      if (errors.length) {
        skipped.push({ rollNo: item.rollNo || 'N/A', reason: errors.join(' ') });
        continue;
      }
      const payload = {
        rollNo: String(item.rollNo).trim().toUpperCase(),
        name: String(item.name).trim(),
        email: String(item.email).trim().toLowerCase(),
        age: Number(item.age),
        course: String(item.course).trim(),
        year: Number(item.year),
        status: item.status || 'Active',
        enrollmentDate: new Date().toISOString(),
      };

      if (getStorageMode() === 'mongodb') {
        try {
          inserted.push(await Student.create(payload));
        } catch (err) {
          skipped.push({ rollNo: payload.rollNo, reason: err.message });
        }
      } else {
        const current = jsonStore.readAll();
        if (current.some((s) => s.email === payload.email || s.rollNo === payload.rollNo)) {
          skipped.push({ rollNo: payload.rollNo, reason: 'Duplicate email or roll number.' });
          continue;
        }
        const row = { _id: jsonStore.createId(), ...payload };
        current.unshift(row);
        jsonStore.writeAll(current);
        inserted.push(row);
      }
    }

    return res.status(201).json({
      message: `Imported ${inserted.length} student(s), skipped ${skipped.length}.`,
      insertedCount: inserted.length,
      skipped,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.createStudent = async (req, res) => {
  try {
    const errors = validatePayload(req.body, false);
    if (errors.length) return res.status(400).json({ error: errors.join(' ') });

    const payload = {
      rollNo: String(req.body.rollNo).trim().toUpperCase(),
      name: String(req.body.name).trim(),
      email: String(req.body.email).trim().toLowerCase(),
      age: Number(req.body.age),
      course: String(req.body.course).trim(),
      year: Number(req.body.year),
      status: req.body.status || 'Active',
      enrollmentDate: req.body.enrollmentDate ? new Date(req.body.enrollmentDate).toISOString() : new Date().toISOString(),
    };

    if (getStorageMode() === 'mongodb') {
      const created = await Student.create(payload);
      return res.status(201).json({ message: 'Student added successfully.', data: created });
    }

    const students = jsonStore.readAll();
    if (students.some((s) => s.email.toLowerCase() === payload.email)) {
      return res.status(400).json({ error: 'A student with this email already exists.' });
    }
    if (students.some((s) => s.rollNo.toUpperCase() === payload.rollNo)) {
      return res.status(400).json({ error: 'A student with this roll number already exists.' });
    }

    const newStudent = { _id: jsonStore.createId(), ...payload };
    students.unshift(newStudent);
    jsonStore.writeAll(students);
    return res.status(201).json({ message: 'Student added successfully.', data: newStudent });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Duplicate email or roll number already exists.' });
    }
    return res.status(500).json({ error: err.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const errors = validatePayload(req.body, true);
    if (errors.length) return res.status(400).json({ error: errors.join(' ') });

    const updates = {};
    if (req.body.rollNo !== undefined) updates.rollNo = String(req.body.rollNo).trim().toUpperCase();
    if (req.body.name !== undefined) updates.name = String(req.body.name).trim();
    if (req.body.email !== undefined) updates.email = String(req.body.email).trim().toLowerCase();
    if (req.body.age !== undefined) updates.age = Number(req.body.age);
    if (req.body.course !== undefined) updates.course = String(req.body.course).trim();
    if (req.body.year !== undefined) updates.year = Number(req.body.year);
    if (req.body.status !== undefined) updates.status = req.body.status;

    if (getStorageMode() === 'mongodb') {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid student ID format.' });
      }
      const updated = await Student.findByIdAndUpdate(
        id,
        { $set: updates },
        { new: true, runValidators: true }
      );
      if (!updated) return res.status(404).json({ error: 'Student not found.' });
      return res.json({ message: 'Student updated successfully.', data: updated });
    }

    const students = jsonStore.readAll();
    const index = students.findIndex((s) => s._id === id);
    if (index === -1) return res.status(404).json({ error: 'Student not found.' });

    if (updates.email && students.some((s) => s._id !== id && s.email.toLowerCase() === updates.email)) {
      return res.status(400).json({ error: 'A student with this email already exists.' });
    }
    if (updates.rollNo && students.some((s) => s._id !== id && s.rollNo.toUpperCase() === updates.rollNo)) {
      return res.status(400).json({ error: 'A student with this roll number already exists.' });
    }

    students[index] = { ...students[index], ...updates };
    jsonStore.writeAll(students);
    return res.json({ message: 'Student updated successfully.', data: students[index] });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Duplicate email or roll number already exists.' });
    }
    return res.status(500).json({ error: err.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    if (getStorageMode() === 'mongodb') {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid student ID format.' });
      }
      const deleted = await Student.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ error: 'Student not found.' });
      return res.json({ message: 'Student deleted successfully.', data: deleted });
    }

    const students = jsonStore.readAll();
    const index = students.findIndex((s) => s._id === id);
    if (index === -1) return res.status(404).json({ error: 'Student not found.' });

    const [deleted] = students.splice(index, 1);
    jsonStore.writeAll(students);
    return res.json({ message: 'Student deleted successfully.', data: deleted });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
