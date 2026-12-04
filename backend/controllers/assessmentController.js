const Assessment = require('../models/Assessment');
const Student = require('../models/Student');

/**
 * @desc    Get all assessments (optionally filter by studentId, subject, etc.)
 * @route   GET /api/assessments
 * @access  Public / Protected
 */
const getAssessments = async (req, res, next) => {
  try {
    const { studentId, subject, type } = req.query;
    let query = {};

    if (studentId) query.studentId = studentId;
    if (subject && subject !== 'all') query.subject = { $regex: subject, $options: 'i' };
    if (type && type !== 'all') query.assessmentTitle = { $regex: type, $options: 'i' };

    const assessments = await Assessment.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: assessments.length,
      data: assessments
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get assessment by ID
 * @route   GET /api/assessments/:id
 * @access  Public / Protected
 */
const getAssessmentById = async (req, res, next) => {
  try {
    const id = req.params.id;
    let assessment = await Assessment.findOne({ id });

    if (!assessment && id.match(/^[0-9a-fA-F]{24}$/)) {
      assessment = await Assessment.findById(id);
    }

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: `Assessment not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      data: assessment
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Create new assessment & recalculate student average
 * @route   POST /api/assessments
 * @access  Private (Volunteer / Admin)
 */
const createAssessment = async (req, res, next) => {
  try {
    const payload = req.body;

    if (!payload.studentId || payload.score === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Student ID and Score are required.'
      });
    }

    const student = await Student.findOne({
      $or: [{ id: payload.studentId }, ...(payload.studentId.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: payload.studentId }] : [])]
    });

    const score = parseFloat(payload.score) || 0;
    const total = parseFloat(payload.total) || 50;
    const pct = Math.round((score / total) * 100);

    let status = 'Proficient';
    let badgeClass = 'badge-success';
    if (pct >= 90) {
      status = 'Distinction';
      badgeClass = 'badge-success';
    } else if (pct >= 75) {
      status = 'Mastery';
      badgeClass = 'badge-success';
    } else if (pct >= 50) {
      status = 'Developing';
      badgeClass = 'badge-warning';
    } else {
      status = 'Flagged Remedial';
      badgeClass = 'badge-danger';
    }

    const id = payload.id || `ASS-${Date.now()}`;

    const newAssessment = await Assessment.create({
      id,
      date: payload.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      assessmentTitle: payload.assessmentTitle || payload.title || 'Diagnostic Assessment',
      studentId: student ? student.id : payload.studentId,
      studentName: student ? student.name : (payload.studentName || 'Student'),
      cohort: student ? `Grade ${student.grade} • Roll #${student.id.slice(-3)}` : 'Savera Cohort',
      grade: student ? student.grade : (payload.grade || 7),
      subject: payload.subject || 'General',
      topic: payload.topic || payload.assessmentTitle || 'Unit Review',
      score,
      total,
      percentage: pct,
      status,
      badgeClass,
      evaluator: payload.evaluator || (req.user ? req.user.name : 'Priya Sharma'),
      evaluatorRole: payload.evaluatorRole || (req.user ? req.user.title : 'Volunteer Tutor'),
      remarks: payload.remarks || 'Assessment evaluated and recorded.'
    });

    // Update Student remedial flag and average score
    if (student) {
      if (pct < 50) {
        student.status = 'Needs Support';
        student.stage = 'Needs Attention';
        student.attentionStatus = `Flagged in ${payload.subject || 'Subject'} (${pct}%). Remedial coaching scheduled.`;
      }

      // Recompute average score for student across all assessments
      const allStudentAssessments = await Assessment.find({ studentId: student.id });
      if (allStudentAssessments.length > 0) {
        const sum = allStudentAssessments.reduce((acc, a) => acc + (a.percentage || 0), 0);
        student.avgScore = Math.round(sum / allStudentAssessments.length);
      }
      student.lastUpdated = `Today • Assessment (${payload.subject || 'Subject'})`;
      await student.save();
    }

    res.status(201).json({
      success: true,
      message: `Assessment recorded for ${newAssessment.studentName}!`,
      data: newAssessment
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update assessment
 * @route   PUT /api/assessments/:id
 * @access  Private (Volunteer / Admin)
 */
const updateAssessment = async (req, res, next) => {
  try {
    const id = req.params.id;
    let query = { id };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { $or: [{ id }, { _id: id }] };
    }

    const payload = { ...req.body };
    if (payload.score !== undefined && payload.total !== undefined) {
      payload.percentage = Math.round((parseFloat(payload.score) / parseFloat(payload.total)) * 100);
    }

    const assessment = await Assessment.findOneAndUpdate(query, payload, {
      new: true,
      runValidators: true
    });

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: `Assessment not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Assessment updated successfully!',
      data: assessment
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete assessment
 * @route   DELETE /api/assessments/:id
 * @access  Private (Admin)
 */
const deleteAssessment = async (req, res, next) => {
  try {
    const id = req.params.id;
    let query = { id };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { $or: [{ id }, { _id: id }] };
    }

    const assessment = await Assessment.findOneAndDelete(query);

    if (!assessment) {
      return res.status(404).json({
        success: false,
        message: `Assessment not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: `Assessment ${assessment.id} deleted successfully!`,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAssessments,
  getAssessmentById,
  createAssessment,
  updateAssessment,
  deleteAssessment
};
