const { readJsonFile, writeJsonFile, generateId } = require('../utils/jsonFileHelper');

const FILE_NAME = 'assessments.json';

/**
 * @desc    Get all assessments from JSON file
 * @route   GET /api/json/assessments
 */
const getJsonAssessments = async (req, res, next) => {
  try {
    const assessments = await readJsonFile(FILE_NAME, []);
    const { studentId, subject } = req.query;

    let filtered = assessments;
    if (studentId) {
      filtered = filtered.filter(a => a.studentId === studentId);
    }
    if (subject && subject !== 'all') {
      filtered = filtered.filter(a => (a.subject || '').toLowerCase().includes(subject.toLowerCase()));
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
 * @desc    Get assessment by ID from JSON file
 * @route   GET /api/json/assessments/:id
 */
const getJsonAssessmentById = async (req, res, next) => {
  try {
    const assessments = await readJsonFile(FILE_NAME, []);
    const assessment = assessments.find(a => a.id === req.params.id);

    if (!assessment) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Assessment not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      data: assessment
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Add assessment into JSON file
 * @route   POST /api/json/assessments
 */
const createJsonAssessment = async (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload.studentId || payload.score === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Student ID and Score are required.'
      });
    }

    const assessments = await readJsonFile(FILE_NAME, []);
    const id = payload.id || generateId('ASS');

    const score = parseFloat(payload.score) || 0;
    const total = parseFloat(payload.total) || 50;
    const pct = Math.round((score / total) * 100);

    let status = 'Proficient';
    let badgeClass = 'badge-success';
    if (pct >= 90) { status = 'Distinction'; badgeClass = 'badge-success'; }
    else if (pct >= 75) { status = 'Mastery'; badgeClass = 'badge-success'; }
    else if (pct >= 50) { status = 'Developing'; badgeClass = 'badge-warning'; }
    else { status = 'Flagged Remedial'; badgeClass = 'badge-danger'; }

    const newAssessment = {
      id,
      date: payload.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      assessmentTitle: payload.assessmentTitle || 'Diagnostic Unit',
      studentId: payload.studentId,
      studentName: payload.studentName || 'Student',
      cohort: payload.cohort || 'Savera Cohort',
      grade: payload.grade || 7,
      subject: payload.subject || 'General',
      topic: payload.topic || payload.assessmentTitle || 'Unit Review',
      score,
      total,
      percentage: pct,
      status,
      badgeClass,
      evaluator: payload.evaluator || 'Priya Sharma',
      evaluatorRole: payload.evaluatorRole || 'Volunteer Tutor',
      remarks: payload.remarks || 'Assessment evaluated and recorded.',
      createdAt: new Date().toISOString()
    };

    assessments.unshift(newAssessment);
    await writeJsonFile(FILE_NAME, assessments);

    res.status(201).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Assessment ${newAssessment.id} recorded in ${FILE_NAME}!`,
      data: newAssessment
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update assessment in JSON file
 * @route   PUT /api/json/assessments/:id
 */
const updateJsonAssessment = async (req, res, next) => {
  try {
    const assessments = await readJsonFile(FILE_NAME, []);
    const index = assessments.findIndex(a => a.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Assessment not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    const payload = { ...req.body };
    if (payload.score !== undefined && payload.total !== undefined) {
      payload.percentage = Math.round((parseFloat(payload.score) / parseFloat(payload.total)) * 100);
    }

    assessments[index] = {
      ...assessments[index],
      ...payload,
      id: assessments[index].id,
      updatedAt: new Date().toISOString()
    };

    await writeJsonFile(FILE_NAME, assessments);

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Assessment ${assessments[index].id} updated in ${FILE_NAME}!`,
      data: assessments[index]
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete assessment from JSON file
 * @route   DELETE /api/json/assessments/:id
 */
const deleteJsonAssessment = async (req, res, next) => {
  try {
    const assessments = await readJsonFile(FILE_NAME, []);
    const index = assessments.findIndex(a => a.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Assessment not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    const removed = assessments.splice(index, 1)[0];
    await writeJsonFile(FILE_NAME, assessments);

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Assessment ${removed.id} deleted from ${FILE_NAME}!`,
      data: removed
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getJsonAssessments,
  getJsonAssessmentById,
  createJsonAssessment,
  updateJsonAssessment,
  deleteJsonAssessment
};
