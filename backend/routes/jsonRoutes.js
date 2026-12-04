const express = require('express');
const router = express.Router();

const {
  getJsonStudents,
  getJsonStudentById,
  createJsonStudent,
  updateJsonStudent,
  deleteJsonStudent
} = require('../controllers/jsonStudentController');

const {
  getJsonVolunteers,
  getJsonVolunteerById,
  createJsonVolunteer,
  updateJsonVolunteer,
  deleteJsonVolunteer
} = require('../controllers/jsonVolunteerController');

const {
  getJsonTeachingSessions,
  getJsonTeachingSessionById,
  createJsonTeachingSession,
  updateJsonTeachingSession,
  deleteJsonTeachingSession
} = require('../controllers/jsonTeachingController');

const {
  getJsonAssessments,
  getJsonAssessmentById,
  createJsonAssessment,
  updateJsonAssessment,
  deleteJsonAssessment
} = require('../controllers/jsonAssessmentController');

const {
  getJsonHomework,
  getJsonHomeworkById,
  createJsonHomework,
  updateJsonHomework,
  deleteJsonHomework
} = require('../controllers/jsonHomeworkController');

// Students JSON routes
router.route('/students')
  .get(getJsonStudents)
  .post(createJsonStudent);

router.route('/students/:id')
  .get(getJsonStudentById)
  .put(updateJsonStudent)
  .delete(deleteJsonStudent);

// Volunteers JSON routes
router.route('/volunteers')
  .get(getJsonVolunteers)
  .post(createJsonVolunteer);

router.route('/volunteers/:id')
  .get(getJsonVolunteerById)
  .put(updateJsonVolunteer)
  .delete(deleteJsonVolunteer);

// Teaching Sessions JSON routes
router.route('/teaching-sessions')
  .get(getJsonTeachingSessions)
  .post(createJsonTeachingSession);

router.route('/teaching-sessions/:id')
  .get(getJsonTeachingSessionById)
  .put(updateJsonTeachingSession)
  .delete(deleteJsonTeachingSession);

// Assessments JSON routes
router.route('/assessments')
  .get(getJsonAssessments)
  .post(createJsonAssessment);

router.route('/assessments/:id')
  .get(getJsonAssessmentById)
  .put(updateJsonAssessment)
  .delete(deleteJsonAssessment);

// Homework JSON routes
router.route('/homework')
  .get(getJsonHomework)
  .post(createJsonHomework);

router.route('/homework/:id')
  .get(getJsonHomeworkById)
  .put(updateJsonHomework)
  .delete(deleteJsonHomework);

module.exports = router;
