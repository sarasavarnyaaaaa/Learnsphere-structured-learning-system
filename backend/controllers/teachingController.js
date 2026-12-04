const TeachingSession = require('../models/TeachingSession');
const Student = require('../models/Student');
const Homework = require('../models/Homework');

/**
 * @desc    Get all teaching sessions (optionally filter by studentId, subject, date)
 * @route   GET /api/teaching-sessions
 * @access  Public / Protected
 */
const getTeachingSessions = async (req, res, next) => {
  try {
    const { studentId, subject } = req.query;
    let query = {};

    if (studentId) query.studentId = studentId;
    if (subject && subject !== 'all') query.subject = { $regex: subject, $options: 'i' };

    const sessions = await TeachingSession.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: sessions.length,
      data: sessions
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get teaching session by ID
 * @route   GET /api/teaching-sessions/:id
 * @access  Public / Protected
 */
const getTeachingSessionById = async (req, res, next) => {
  try {
    const id = req.params.id;
    let session = await TeachingSession.findOne({ id });

    if (!session && id.match(/^[0-9a-fA-F]{24}$/)) {
      session = await TeachingSession.findById(id);
    }

    if (!session) {
      return res.status(404).json({
        success: false,
        message: `Teaching session not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      data: session
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Create teaching session & update student progress + auto-assign homework
 * @route   POST /api/teaching-sessions
 * @access  Private (Volunteer / Admin)
 */
const createTeachingSession = async (req, res, next) => {
  try {
    const payload = req.body;

    if (!payload.studentId || !payload.chapter) {
      return res.status(400).json({
        success: false,
        message: 'Student ID and Chapter/Unit Title are required.'
      });
    }

    // Look up student to ensure student exists and has valid name
    const student = await Student.findOne({
      $or: [{ id: payload.studentId }, ...(payload.studentId.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: payload.studentId }] : [])]
    });

    const studentName = student ? student.name : (payload.studentName || 'Student');
    const id = payload.id || `SESS-${Date.now()}`;

    const newSession = await TeachingSession.create({
      id,
      date: payload.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: payload.time || payload.duration || '1 Hour 30 Mins (Standard)',
      studentId: payload.studentId,
      studentName,
      volunteerName: payload.volunteerName || (req.user ? req.user.name : 'Priya Sharma'),
      volunteerInitials: payload.volunteerInitials || (req.user && req.user.name ? req.user.name.split(' ').map(n=>n[0]).join('') : 'PS'),
      subject: payload.subject || 'Mathematics',
      room: payload.room || 'Room B',
      chapter: payload.chapter,
      topic: payload.topic || `${payload.chapter} (${(payload.conceptsExplained || '').substring(0, 45)})`,
      understandingText: payload.understandingText || 'Got the hang of it',
      understandingPercent: payload.understandingPercent || 80,
      understandingTag: payload.understandingTag || (payload.understandingPercent >= 90 ? 'Excellent' : payload.understandingPercent >= 75 ? 'Good' : 'Needs Review'),
      participation: payload.participation || 'High (Active)',
      handoverNote: payload.handoverNote || `${payload.conceptsExplained || ''} Stumbling block: ${payload.stumblingBlocks || 'None reported'}`,
      stumblingBlocks: payload.stumblingBlocks || '',
      homeworkAssigned: payload.homeworkAssigned || '',
      homeworkDeadline: payload.homeworkDeadline || 'Next Session',
      updatedProgress: payload.updatedProgress || null
    });

    // Update student progress in Student collection
    if (student) {
      if (payload.updatedProgress) {
        student.syllabusDone = parseInt(payload.updatedProgress, 10);
      }
      student.lastUpdated = `Today • Session Logged (${payload.subject || 'Subject'})`;

      // Update subject curriculum matching subject
      const subjectMatch = student.subjectCurriculum.find(sc => sc.name.toLowerCase() === (payload.subject || '').toLowerCase());
      if (subjectMatch) {
        if (payload.updatedProgress) subjectMatch.percentage = parseInt(payload.updatedProgress, 10);
        subjectMatch.currentTopic = payload.chapter || subjectMatch.currentTopic;
        subjectMatch.lastTaught = 'Today';
        subjectMatch.mentor = req.user ? req.user.name : 'Priya S.';
      }

      await student.save();

      // If homework was assigned in session log, automatically create Homework entry
      if (payload.homeworkAssigned && payload.homeworkAssigned.trim()) {
        await Homework.create({
          id: `HW-${Date.now()}`,
          studentId: student.id,
          studentName: student.name,
          grade: student.grade,
          subject: payload.subject || 'Mathematics',
          title: payload.homeworkAssigned.substring(0, 45) + (payload.homeworkAssigned.length > 45 ? '...' : ''),
          details: payload.homeworkAssigned,
          dueDate: payload.homeworkDeadline || 'Next Session',
          status: 'Pending',
          badgeClass: 'badge-warning',
          isCompleted: false,
          progressInfo: 'Assigned via session update'
        });
      }
    }

    res.status(201).json({
      success: true,
      message: 'Teaching session recorded & baton handed over successfully!',
      data: newSession
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update teaching session
 * @route   PUT /api/teaching-sessions/:id
 * @access  Private (Volunteer / Admin)
 */
const updateTeachingSession = async (req, res, next) => {
  try {
    const id = req.params.id;
    let query = { id };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { $or: [{ id }, { _id: id }] };
    }

    const session = await TeachingSession.findOneAndUpdate(query, req.body, {
      new: true,
      runValidators: true
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: `Teaching session not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Teaching session updated successfully!',
      data: session
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete teaching session
 * @route   DELETE /api/teaching-sessions/:id
 * @access  Private (Admin)
 */
const deleteTeachingSession = async (req, res, next) => {
  try {
    const id = req.params.id;
    let query = { id };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { $or: [{ id }, { _id: id }] };
    }

    const session = await TeachingSession.findOneAndDelete(query);

    if (!session) {
      return res.status(404).json({
        success: false,
        message: `Teaching session not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: `Teaching session ${session.id} deleted successfully!`,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getTeachingSessions,
  getTeachingSessionById,
  createTeachingSession,
  updateTeachingSession,
  deleteTeachingSession
};
