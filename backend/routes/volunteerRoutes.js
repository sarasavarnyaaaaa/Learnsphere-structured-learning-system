const express = require('express');
const router = express.Router();
const {
  getVolunteers,
  getVolunteerById,
  createVolunteer,
  updateVolunteer,
  deleteVolunteer
} = require('../controllers/volunteerController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(getVolunteers)
  .post(protect, authorize('admin'), createVolunteer);

router.route('/:id')
  .get(getVolunteerById)
  .put(protect, authorize('admin'), updateVolunteer)
  .delete(protect, authorize('admin'), deleteVolunteer);

module.exports = router;
