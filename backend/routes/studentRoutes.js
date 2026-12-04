const express = require('express');
const router = express.Router();
const {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(getStudents)
  .post(protect, authorize('admin', 'volunteer'), createStudent);

router.route('/:id')
  .get(getStudentById)
  .put(protect, authorize('admin', 'volunteer'), updateStudent)
  .delete(protect, authorize('admin'), deleteStudent);

module.exports = router;
