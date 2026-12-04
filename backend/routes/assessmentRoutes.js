const express = require('express');
const router = express.Router();
const {
  getAssessments,
  getAssessmentById,
  createAssessment,
  updateAssessment,
  deleteAssessment
} = require('../controllers/assessmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(getAssessments)
  .post(protect, authorize('volunteer', 'admin'), createAssessment);

router.route('/:id')
  .get(getAssessmentById)
  .put(protect, authorize('volunteer', 'admin'), updateAssessment)
  .delete(protect, authorize('admin'), deleteAssessment);

module.exports = router;
