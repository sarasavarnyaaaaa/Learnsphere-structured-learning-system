const { readJsonFile, writeJsonFile, generateId } = require('../utils/jsonFileHelper');

const FILE_NAME = 'students.json';

/**
 * @desc    Get all students from JSON file
 * @route   GET /api/json/students
 */
const getJsonStudents = async (req, res, next) => {
  try {
    const students = await readJsonFile(FILE_NAME, []);
    const { search, grade, status } = req.query;

    let filtered = students;
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(s =>
        (s.name && s.name.toLowerCase().includes(q)) ||
        (s.id && s.id.toLowerCase().includes(q)) ||
        (s.school && s.school.toLowerCase().includes(q))
      );
    }
    if (grade && grade !== 'all') {
      filtered = filtered.filter(s => String(s.grade) === String(grade));
    }
    if (status && status !== 'all') {
      filtered = filtered.filter(s => s.status === status);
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
 * @desc    Get single student from JSON file by ID
 * @route   GET /api/json/students/:id
 */
const getJsonStudentById = async (req, res, next) => {
  try {
    const students = await readJsonFile(FILE_NAME, []);
    const student = students.find(s => s.id === req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Student not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      data: student
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Add new student into JSON file
 * @route   POST /api/json/students
 */
const createJsonStudent = async (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload.name) {
      return res.status(400).json({
        success: false,
        message: 'Student name is required.'
      });
    }

    const students = await readJsonFile(FILE_NAME, []);
    const id = payload.id || generateId('SAV');

    const names = payload.name.trim().split(' ');
    const initials = names.length > 1
      ? (names[0][0] + names[names.length - 1][0]).toUpperCase()
      : names[0].substring(0, 2).toUpperCase();

    const newStudent = {
      id,
      name: payload.name,
      initials,
      badgeColor: payload.badgeColor || 'teal',
      grade: parseInt(payload.grade, 10) || 7,
      gradeBand: payload.grade <= 4 ? 'Grade 1-4' : payload.grade <= 8 ? 'Grade 5-8' : 'Grade 9-10',
      section: payload.section || 'Section A',
      school: payload.school || 'Savera Campus Center',
      enrolled: payload.enrolled || 'Today',
      primaryMentor: payload.primaryMentor || 'Unassigned',
      weekendMentor: payload.weekendMentor || 'TBD',
      campusCenter: payload.campusCenter || 'OA L01',
      attendance: payload.attendance || 100,
      attendancePresent: payload.attendancePresent || 1,
      attendanceTotal: payload.attendanceTotal || 1,
      syllabusDone: parseInt(payload.syllabusDone, 10) || 15,
      syllabusUnitsDone: 2,
      syllabusTotalUnits: 25,
      avgScore: parseInt(payload.avgScore, 10) || 75,
      status: payload.status || 'Active',
      stage: 'Stage 1/5',
      assignedVolunteer: payload.primaryMentor || 'Unassigned',
      enrolledSubjects: Array.isArray(payload.enrolledSubjects) ? payload.enrolledSubjects : ['Mathematics', 'Science'],
      lastUpdated: 'Just now (JSON API)',
      coordinatorNotes: payload.coordinatorNotes || 'Created via JSON Storage API',
      attentionStatus: 'New record created in students.json',
      subjectCurriculum: payload.subjectCurriculum || [],
      createdAt: new Date().toISOString()
    };

    // Prepend to array
    students.unshift(newStudent);
    await writeJsonFile(FILE_NAME, students);

    res.status(201).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Student ${newStudent.name} saved to ${FILE_NAME}!`,
      data: newStudent
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update student in JSON file
 * @route   PUT /api/json/students/:id
 */
const updateJsonStudent = async (req, res, next) => {
  try {
    const students = await readJsonFile(FILE_NAME, []);
    const index = students.findIndex(s => s.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Student not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    students[index] = {
      ...students[index],
      ...req.body,
      id: students[index].id, // keep original ID
      lastUpdated: 'Updated via JSON API',
      updatedAt: new Date().toISOString()
    };

    await writeJsonFile(FILE_NAME, students);

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Student ${students[index].name} updated in ${FILE_NAME}!`,
      data: students[index]
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete student from JSON file
 * @route   DELETE /api/json/students/:id
 */
const deleteJsonStudent = async (req, res, next) => {
  try {
    const students = await readJsonFile(FILE_NAME, []);
    const index = students.findIndex(s => s.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        storage: 'local-json-file',
        message: `Student not found in ${FILE_NAME} with ID: ${req.params.id}`
      });
    }

    const removed = students.splice(index, 1)[0];
    await writeJsonFile(FILE_NAME, students);

    res.status(200).json({
      success: true,
      storage: 'local-json-file',
      file: `backend/data/${FILE_NAME}`,
      message: `Student ${removed.name} (${removed.id}) deleted from ${FILE_NAME}!`,
      data: removed
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getJsonStudents,
  getJsonStudentById,
  createJsonStudent,
  updateJsonStudent,
  deleteJsonStudent
};
