const { readJsonFile, writeJsonFile, generateId } = require('../utils/jsonFileHelper');

const FILE_NAME = 'volunteers.json';

/**
 * @desc    Get all volunteers from JSON file
 * @route   GET /api/json/volunteers
 */
const getJsonVolunteers = async (req, res, next) => {
  try {
    const volunteers = await readJsonFile(FILE_NAME, []);
    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      count: volunteers.length,
      data: volunteers
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get volunteer by ID from JSON file
 * @route   GET /api/json/volunteers/:id
 */
const getJsonVolunteerById = async (req, res, next) => {
  try {
    const volunteers = await readJsonFile(FILE_NAME, []);
    const volunteer = volunteers.find(v => v.id === req.params.id);

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Volunteer not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      data: volunteer
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Add volunteer into JSON file
 * @route   POST /api/json/volunteers
 */
const createJsonVolunteer = async (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload.name) {
      return res.status(400).json({
        success: false,
        message: 'Volunteer name is required.'
      });
    }

    const volunteers = await readJsonFile(FILE_NAME, []);
    const id = payload.id || generateId('MENT');

    const names = payload.name.trim().split(' ');
    const initials = names.length > 1
      ? (names[0][0] + names[names.length - 1][0]).toUpperCase()
      : names[0].substring(0, 2).toUpperCase();

    const newVolunteer = {
      id,
      name: payload.name,
      initials,
      subject: payload.subject || 'General STEM',
      college: payload.college || 'Collegiate Volunteer',
      hoursLogged: payload.hoursLogged || 0,
      sessionsCompleted: payload.sessionsCompleted || 0,
      totalSessionsTarget: payload.totalSessionsTarget || 20,
      attendanceRate: 100,
      activeLearnersCount: payload.activeLearnersCount || 0,
      email: payload.email || '',
      phone: payload.phone || '',
      createdAt: new Date().toISOString()
    };

    volunteers.unshift(newVolunteer);
    await writeJsonFile(FILE_NAME, volunteers);

    res.status(201).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Volunteer ${newVolunteer.name} saved to ${FILE_NAME}!`,
      data: newVolunteer
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update volunteer in JSON file
 * @route   PUT /api/json/volunteers/:id
 */
const updateJsonVolunteer = async (req, res, next) => {
  try {
    const volunteers = await readJsonFile(FILE_NAME, []);
    const index = volunteers.findIndex(v => v.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Volunteer not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    volunteers[index] = {
      ...volunteers[index],
      ...req.body,
      id: volunteers[index].id,
      updatedAt: new Date().toISOString()
    };

    await writeJsonFile(FILE_NAME, volunteers);

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Volunteer ${volunteers[index].name} updated in ${FILE_NAME}!`,
      data: volunteers[index]
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete volunteer from JSON file
 * @route   DELETE /api/json/volunteers/:id
 */
const deleteJsonVolunteer = async (req, res, next) => {
  try {
    const volunteers = await readJsonFile(FILE_NAME, []);
    const index = volunteers.findIndex(v => v.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Volunteer not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    const removed = volunteers.splice(index, 1)[0];
    await writeJsonFile(FILE_NAME, volunteers);

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Volunteer ${removed.name} deleted from ${FILE_NAME}!`,
      data: removed
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getJsonVolunteers,
  getJsonVolunteerById,
  createJsonVolunteer,
  updateJsonVolunteer,
  deleteJsonVolunteer
};
