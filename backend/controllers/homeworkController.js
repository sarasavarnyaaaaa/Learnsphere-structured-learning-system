const Homework = require('../models/Homework');
const Student = require('../models/Student');

/**
 * @desc    Get all homework (with optional status, subject filters)
 * @route   GET /api/homework
 * @access  Public / Protected
 */
const getHomework = async (req, res, next) => {
  try {
    const { studentId, status, subject } = req.query;
    let query = {};

    if (studentId) query.studentId = studentId;

    if (status) {
      if (status === 'Completed') query.isCompleted = true;
      else if (status === 'Pending') query.isCompleted = false;
      else if (status !== 'all') query.status = { $regex: status, $options: 'i' };
    }

    if (subject && subject !== 'all') {
      query.subject = { $regex: subject, $options: 'i' };
    }

    const homeworkList = await Homework.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: homeworkList.length,
      data: homeworkList
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get single homework by ID
 * @route   GET /api/homework/:id
 * @access  Public / Protected
 */
const getHomeworkById = async (req, res, next) => {
  try {
    const id = req.params.id;
    let hw = await Homework.findOne({ id });

    if (!hw && id.match(/^[0-9a-fA-F]{24}$/)) {
      hw = await Homework.findById(id);
    }

    if (!hw) {
      return res.status(404).json({
        success: false,
        message: `Homework not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      data: hw
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Create homework assignment
 * @route   POST /api/homework
 * @access  Private (Volunteer / Admin)
 */
const createHomework = async (req, res, next) => {
  try {
    const payload = req.body;

    if (!payload.studentId || !payload.title) {
      return res.status(400).json({
        success: false,
        message: 'Student ID and Homework Title are required.'
      });
    }

    const student = await Student.findOne({
      $or: [{ id: payload.studentId }, ...(payload.studentId.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: payload.studentId }] : [])]
    });

    const id = payload.id || `HW-${Date.now()}`;

    const newHw = await Homework.create({
      id,
      studentId: student ? student.id : payload.studentId,
      studentName: student ? student.name : (payload.studentName || 'Student'),
      grade: student ? student.grade : (payload.grade || 7),
      subject: payload.subject || 'General',
      title: payload.title,
      details: payload.details || '',
      assignedDate: payload.assignedDate || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      dueDate: payload.dueDate || 'Next Session',
      status: payload.status || 'Pending',
      badgeClass: payload.badgeClass || 'badge-warning',
      isCompleted: payload.isCompleted !== undefined ? payload.isCompleted : false,
      progressInfo: payload.progressInfo || 'Worksheet PDF'
    });

    res.status(201).json({
      success: true,
      message: `Homework assigned to ${newHw.studentName}!`,
      data: newHw
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update homework status or details
 * @route   PUT /api/homework/:id
 * @access  Private (Volunteer / Admin)
 */
const updateHomework = async (req, res, next) => {
  try {
    const id = req.params.id;
    let query = { id };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { $or: [{ id }, { _id: id }] };
    }

    const payload = { ...req.body };
    if (payload.isCompleted !== undefined) {
      payload.badgeClass = payload.isCompleted ? 'badge-success' : 'badge-warning';
    }

    const hw = await Homework.findOneAndUpdate(query, payload, {
      new: true,
      runValidators: true
    });

    if (!hw) {
      return res.status(404).json({
        success: false,
        message: `Homework not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: `Homework updated for ${hw.studentName}!`,
      data: hw
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete homework
 * @route   DELETE /api/homework/:id
 * @access  Private (Admin)
 */
const deleteHomework = async (req, res, next) => {
  try {
    const id = req.params.id;
    let query = { id };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { $or: [{ id }, { _id: id }] };
    }

    const hw = await Homework.findOneAndDelete(query);

    if (!hw) {
      return res.status(404).json({
        success: false,
        message: `Homework not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: `Homework "${hw.title}" deleted!`,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getHomework,
  getHomeworkById,
  createHomework,
  updateHomework,
  deleteHomework
};
