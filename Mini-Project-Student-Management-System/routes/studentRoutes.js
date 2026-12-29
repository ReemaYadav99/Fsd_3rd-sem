const express = require('express');
const {
  getMeta,
  getStats,
  getStudentById,
  getStudents,
  bulkImportStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

const router = express.Router();

router.get('/meta', getMeta);
router.get('/stats', getStats);
router.post('/bulk', bulkImportStudents);
router.get('/', getStudents);
router.get('/:id', getStudentById);
router.post('/', createStudent);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

module.exports = router;
