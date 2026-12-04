const { readJsonFile, writeJsonFile, generateId } = require('../utils/jsonFileHelper');

const FILE_NAME = 'teachingSessions.json';

/**
 * @desc    Get all teaching sessions from JSON file
 * @route   GET /api/json/teaching-sessions
 */
const getJsonTeachingSessions = async (req, res, next) => {
  try {
    const sessions = await readJsonFile(FILE_NAME, []);
    const { studentId } = req.query;

    let filtered = sessions;
    if (studentId) {
      filtered = filtered.filter(s => s.studentId === studentId);
    }

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      count: filtered.length,
      data: filtered
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get teaching session by ID from JSON file
 * @route   GET /api/json/teaching-sessions/:id
 */
const getJsonTeachingSessionById = async (req, res, next) => {
  try {
    const sessions = await readJsonFile(FILE_NAME, []);
    const session = sessions.find(s => s.id === req.params.id);

    if (!session) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Teaching session not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      data: session
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Add teaching session into JSON file
 * @route   POST /api/json/teaching-sessions
 */
const createJsonTeachingSession = async (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload.studentId || !payload.chapter) {
      return res.status(400).json({
        success: false,
        message: 'Student ID and Chapter are required.'
      });
    }

    const sessions = await readJsonFile(FILE_NAME, []);
    const id = payload.id || generateId('SESS');

    const newSession = {
      id,
      date: payload.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: payload.time || payload.duration || '1 Hour 30 Mins (Standard)',
      studentId: payload.studentId,
      studentName: payload.studentName || 'Student',
      volunteerName: payload.volunteerName || 'Priya Sharma',
      volunteerInitials: payload.volunteerInitials || 'PS',
      subject: payload.subject || 'Mathematics',
      room: payload.room || 'Room B',
      chapter: payload.chapter,
      topic: payload.topic || payload.chapter,
      understandingText: payload.understandingText || 'Got the hang of it',
      understandingPercent: payload.understandingPercent || 80,
      understandingTag: payload.understandingTag || 'Good',
      participation: payload.participation || 'High (Active)',
      handoverNote: payload.handoverNote || '',
      stumblingBlocks: payload.stumblingBlocks || '',
      homeworkAssigned: payload.homeworkAssigned || '',
      homeworkDeadline: payload.homeworkDeadline || 'Next Session',
      updatedProgress: payload.updatedProgress || null,
      createdAt: new Date().toISOString()
    };

    sessions.unshift(newSession);
    await writeJsonFile(FILE_NAME, sessions);

    res.status(201).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Teaching session ${newSession.id} saved to ${FILE_NAME}!`,
      data: newSession
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update teaching session in JSON file
 * @route   PUT /api/json/teaching-sessions/:id
 */
const updateJsonTeachingSession = async (req, res, next) => {
  try {
    const sessions = await readJsonFile(FILE_NAME, []);
    const index = sessions.findIndex(s => s.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Teaching session not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    sessions[index] = {
      ...sessions[index],
      ...req.body,
      id: sessions[index].id,
      updatedAt: new Date().toISOString()
    };

    await writeJsonFile(FILE_NAME, sessions);

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Teaching session ${sessions[index].id} updated in ${FILE_NAME}!`,
      data: sessions[index]
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete teaching session from JSON file
 * @route   DELETE /api/json/teaching-sessions/:id
 */
const deleteJsonTeachingSession = async (req, res, next) => {
  try {
    const sessions = await readJsonFile(FILE_NAME, []);
    const index = sessions.findIndex(s => s.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Teaching session not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    const removed = sessions.splice(index, 1)[0];
    await writeJsonFile(FILE_NAME, sessions);

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Teaching session ${removed.id} deleted from ${FILE_NAME}!`,
      data: removed
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getJsonTeachingSessions,
  getJsonTeachingSessionById,
  createJsonTeachingSession,
  updateJsonTeachingSession,
  deleteJsonTeachingSession
};
