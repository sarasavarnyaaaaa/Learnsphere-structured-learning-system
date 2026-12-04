const express = require('express');
const router = express.Router();
const {
  getTeachingSessions,
  getTeachingSessionById,
  createTeachingSession,
  updateTeachingSession,
  deleteTeachingSession
} = require('../controllers/teachingController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(getTeachingSessions)
  .post(protect, authorize('volunteer', 'admin'), createTeachingSession);

router.route('/:id')
  .get(getTeachingSessionById)
  .put(protect, authorize('volunteer', 'admin'), updateTeachingSession)
  .delete(protect, authorize('admin'), deleteTeachingSession);

module.exports = router;
