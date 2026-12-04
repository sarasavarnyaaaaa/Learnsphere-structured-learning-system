const Volunteer = require('../models/Volunteer');

/**
 * @desc    Get all volunteers
 * @route   GET /api/volunteers
 * @access  Public / Protected
 */
const getVolunteers = async (req, res, next) => {
  try {
    const { search, subject } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { id: { $regex: search, $options: 'i' } },
        { college: { $regex: search, $options: 'i' } }
      ];
    }

    if (subject && subject !== 'all') {
      query.subject = { $regex: subject, $options: 'i' };
    }

    const volunteers = await Volunteer.find(query).sort({ hoursLogged: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: volunteers.length,
      data: volunteers
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get volunteer by ID
 * @route   GET /api/volunteers/:id
 * @access  Public / Protected
 */
const getVolunteerById = async (req, res, next) => {
  try {
    const id = req.params.id;
    let volunteer = await Volunteer.findOne({ id: id });

    if (!volunteer && id.match(/^[0-9a-fA-F]{24}$/)) {
      volunteer = await Volunteer.findById(id);
    }

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: `Volunteer not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      data: volunteer
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Create volunteer / mentor
 * @route   POST /api/volunteers
 * @access  Private (Admin)
 */
const createVolunteer = async (req, res, next) => {
  try {
    const { name, subject, college, email, phone, totalSessionsTarget } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Volunteer name is required.'
      });
    }

    const names = name.trim().split(' ');
    const initials = names.length > 1
      ? (names[0][0] + names[names.length - 1][0]).toUpperCase()
      : names[0].substring(0, 2).toUpperCase();

    const id = req.body.id || `MENT-${Date.now()}`;

    const newVolunteer = await Volunteer.create({
      id,
      name,
      initials,
      subject: subject || 'General STEM',
      college: college || 'Collegiate Mentor',
      hoursLogged: req.body.hoursLogged || 0,
      sessionsCompleted: req.body.sessionsCompleted || 0,
      totalSessionsTarget: totalSessionsTarget || 20,
      attendanceRate: 100,
      activeLearnersCount: req.body.activeLearnersCount || 0,
      email: email || '',
      phone: phone || ''
    });

    res.status(201).json({
      success: true,
      message: `Volunteer ${newVolunteer.name} registered successfully!`,
      data: newVolunteer
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update volunteer details
 * @route   PUT /api/volunteers/:id
 * @access  Private (Admin)
 */
const updateVolunteer = async (req, res, next) => {
  try {
    const id = req.params.id;
    let query = { id: id };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { $or: [{ id: id }, { _id: id }] };
    }

    const volunteer = await Volunteer.findOneAndUpdate(query, req.body, {
      new: true,
      runValidators: true
    });

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: `Volunteer not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: `Volunteer ${volunteer.name} updated successfully!`,
      data: volunteer
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete volunteer
 * @route   DELETE /api/volunteers/:id
 * @access  Private (Admin)
 */
const deleteVolunteer = async (req, res, next) => {
  try {
    const id = req.params.id;
    let query = { id: id };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { $or: [{ id: id }, { _id: id }] };
    }

    const volunteer = await Volunteer.findOneAndDelete(query);

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: `Volunteer not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: `Volunteer ${volunteer.name} (${volunteer.id}) removed!`,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getVolunteers,
  getVolunteerById,
  createVolunteer,
  updateVolunteer,
  deleteVolunteer
};
