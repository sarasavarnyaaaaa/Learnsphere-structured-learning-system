const { readJsonFile, writeJsonFile, generateId } = require('../utils/jsonFileHelper');

const FILE_NAME = 'homework.json';

/**
 * @desc    Get all homework from JSON file
 * @route   GET /api/json/homework
 */
const getJsonHomework = async (req, res, next) => {
  try {
    const homework = await readJsonFile(FILE_NAME, []);
    const { studentId, status, subject } = req.query;

    let filtered = homework;
    if (studentId) filtered = filtered.filter(h => h.studentId === studentId);
    if (status === 'Completed') filtered = filtered.filter(h => h.isCompleted);
    else if (status === 'Pending') filtered = filtered.filter(h => !h.isCompleted);
    if (subject && subject !== 'all') filtered = filtered.filter(h => (h.subject || '').toLowerCase().includes(subject.toLowerCase()));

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
 * @desc    Get homework by ID from JSON file
 * @route   GET /api/json/homework/:id
 */
const getJsonHomeworkById = async (req, res, next) => {
  try {
    const homework = await readJsonFile(FILE_NAME, []);
    const hw = homework.find(h => h.id === req.params.id);

    if (!hw) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Homework not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      data: hw
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Add homework into JSON file
 * @route   POST /api/json/homework
 */
const createJsonHomework = async (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload.studentId || !payload.title) {
      return res.status(400).json({
        success: false,
        message: 'Student ID and Homework Title are required.'
      });
    }

    const homework = await readJsonFile(FILE_NAME, []);
    const id = payload.id || generateId('HW');

    const newHw = {
      id,
      studentId: payload.studentId,
      studentName: payload.studentName || 'Student',
      grade: payload.grade || 7,
      subject: payload.subject || 'General',
      title: payload.title,
      details: payload.details || '',
      assignedDate: payload.assignedDate || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      dueDate: payload.dueDate || 'Next Session',
      status: payload.status || 'Pending',
      badgeClass: payload.badgeClass || 'badge-warning',
      isCompleted: payload.isCompleted !== undefined ? payload.isCompleted : false,
      progressInfo: payload.progressInfo || 'Worksheet PDF',
      createdAt: new Date().toISOString()
    };

    homework.unshift(newHw);
    await writeJsonFile(FILE_NAME, homework);

    res.status(201).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Homework "${newHw.title}" saved to ${FILE_NAME}!`,
      data: newHw
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update homework in JSON file
 * @route   PUT /api/json/homework/:id
 */
const updateJsonHomework = async (req, res, next) => {
  try {
    const homework = await readJsonFile(FILE_NAME, []);
    const index = homework.findIndex(h => h.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Homework not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    const payload = { ...req.body };
    if (payload.isCompleted !== undefined) {
      payload.badgeClass = payload.isCompleted ? 'badge-success' : 'badge-warning';
    }

    homework[index] = {
      ...homework[index],
      ...payload,
      id: homework[index].id,
      updatedAt: new Date().toISOString()
    };

    await writeJsonFile(FILE_NAME, homework);

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Homework "${homework[index].title}" updated in ${FILE_NAME}!`,
      data: homework[index]
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete homework from JSON file
 * @route   DELETE /api/json/homework/:id
 */
const deleteJsonHomework = async (req, res, next) => {
  try {
    const homework = await readJsonFile(FILE_NAME, []);
    const index = homework.findIndex(h => h.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Homework not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    const removed = homework.splice(index, 1)[0];
    await writeJsonFile(FILE_NAME, homework);

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Homework "${removed.title}" deleted from ${FILE_NAME}!`,
      data: removed
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getJsonHomework,
  getJsonHomeworkById,
  createJsonHomework,
  updateJsonHomework,
  deleteJsonHomework
};
