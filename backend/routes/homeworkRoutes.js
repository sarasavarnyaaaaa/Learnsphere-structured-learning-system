const express = require('express');
const router = express.Router();
const {
  getHomework,
  getHomeworkById,
  createHomework,
  updateHomework,
  deleteHomework
} = require('../controllers/homeworkController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(getHomework)
  .post(protect, authorize('volunteer', 'admin'), createHomework);

router.route('/:id')
  .get(getHomeworkById)
  .put(protect, authorize('volunteer', 'admin'), updateHomework)
  .delete(protect, authorize('admin'), deleteHomework);

module.exports = router;
