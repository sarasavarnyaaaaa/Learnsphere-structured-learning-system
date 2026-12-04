const Student = require('../models/Student');

/**
 * @desc    Get all students (with optional search, gradeBand, subject, status filters)
 * @route   GET /api/students
 * @access  Public / Protected
 */
const getStudents = async (req, res, next) => {
  try {
    const { search, gradeBand, grade, subject, volunteer, status, sort } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { id: { $regex: search, $options: 'i' } },
        { school: { $regex: search, $options: 'i' } }
      ];
    }

    if (gradeBand && gradeBand !== 'all') {
      query.gradeBand = gradeBand;
    }

    if (grade && grade !== 'all') {
      query.grade = parseInt(grade, 10);
    }

    if (status && status !== 'all') {
      query.status = status;
    }

    if (subject && subject !== 'all') {
      query.enrolledSubjects = { $regex: subject, $options: 'i' };
    }

    if (volunteer && volunteer !== 'all') {
      query.$or = [
        { assignedVolunteer: { $regex: volunteer, $options: 'i' } },
        { primaryMentor: { $regex: volunteer, $options: 'i' } }
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'progress-desc') sortOption = { syllabusDone: -1 };
    else if (sort === 'progress-asc') sortOption = { syllabusDone: 1 };
    else if (sort === 'attendance-desc') sortOption = { attendance: -1 };
    else if (sort === 'name-asc') sortOption = { name: 1 };

    const students = await Student.find(query).sort(sortOption);

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Get single student by ID (custom ID e.g. SAV-2024-042 or Mongo _id)
 * @route   GET /api/students/:id
 * @access  Public / Protected
 */
const getStudentById = async (req, res, next) => {
  try {
    const id = req.params.id;
    let student = await Student.findOne({ id: id });

    if (!student && id.match(/^[0-9a-fA-F]{24}$/)) {
      student = await Student.findById(id);
    }

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      data: student
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Create new student
 * @route   POST /api/students
 * @access  Private (Admin / Volunteer)
 */
const createStudent = async (req, res, next) => {
  try {
    const studentData = req.body;

    if (!studentData.name) {
      return res.status(400).json({
        success: false,
        message: 'Student name is required.'
      });
    }

    // Auto-generate ID if not provided
    const id = studentData.id || `SAV-2024-${Math.floor(100 + Math.random() * 900)}`;

    // Compute initials
    const names = studentData.name.trim().split(' ');
    const initials = names.length > 1
      ? (names[0][0] + names[names.length - 1][0]).toUpperCase()
      : names[0].substring(0, 2).toUpperCase();

    // Grade band calculation
    const gradeNum = parseInt(studentData.grade, 10) || 5;
    let gradeBand = 'Grade 5-8';
    if (gradeNum <= 4) gradeBand = 'Grade 1-4';
    else if (gradeNum <= 8) gradeBand = 'Grade 5-8';
    else if (gradeNum <= 10) gradeBand = 'Grade 9-10';
    else gradeBand = 'Grade 11-12';

    const defaultCurriculum = [
      {
        name: 'Mathematics',
        icon: 'fa-calculator',
        percentage: parseInt(studentData.syllabusDone, 10) || 15,
        status: 'Starting',
        chaptersDone: 1,
        totalChapters: 10,
        currentTopic: 'Foundational Baseline Review',
        lastTaught: 'Today',
        mentor: studentData.primaryMentor || 'Unassigned'
      },
      {
        name: 'Science',
        icon: 'fa-flask',
        percentage: 10,
        status: 'Starting',
        chaptersDone: 1,
        totalChapters: 12,
        currentTopic: 'Scientific Inquiry Intro',
        lastTaught: 'Today',
        mentor: studentData.primaryMentor || 'Unassigned'
      }
    ];

    const newStudent = await Student.create({
      id,
      name: studentData.name,
      initials,
      badgeColor: studentData.badgeColor || 'teal',
      grade: gradeNum,
      gradeBand,
      section: studentData.section || 'Section A',
      school: studentData.school || 'Savera Campus Center',
      enrolled: studentData.enrolled || `Today (${new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })})`,
      primaryMentor: studentData.primaryMentor || 'Unassigned',
      weekendMentor: studentData.weekendMentor || 'TBD',
      campusCenter: studentData.campusCenter || 'OA L01',
      attendance: studentData.attendance !== undefined ? studentData.attendance : 100,
      attendancePresent: studentData.attendancePresent || 1,
      attendanceTotal: studentData.attendanceTotal || 1,
      syllabusDone: parseInt(studentData.syllabusDone, 10) || 15,
      syllabusUnitsDone: 2,
      syllabusTotalUnits: 25,
      avgScore: parseInt(studentData.avgScore, 10) || 75,
      status: studentData.status || 'Active',
      stage: studentData.stage || 'Stage 1/5',
      assignedVolunteer: studentData.primaryMentor || 'Unassigned',
      volunteerKey: studentData.primaryMentor ? studentData.primaryMentor.split(' ')[0] : 'Unassigned',
      enrolledSubjects: Array.isArray(studentData.enrolledSubjects)
        ? studentData.enrolledSubjects
        : (studentData.enrolledSubjects ? studentData.enrolledSubjects.split(',').map(s => s.trim()) : ['Mathematics', 'Science']),
      lastUpdated: 'Just now • Enrolled',
      coordinatorNotes: studentData.coordinatorNotes || 'Newly enrolled learner at Savera Community.',
      attentionStatus: 'New intake. Mentor orientation pending.',
      subjectCurriculum: studentData.subjectCurriculum || defaultCurriculum
    });

    res.status(201).json({
      success: true,
      message: `Student ${newStudent.name} (${newStudent.id}) created successfully!`,
      data: newStudent
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Update student
 * @route   PUT /api/students/:id
 * @access  Private (Admin / Volunteer)
 */
const updateStudent = async (req, res, next) => {
  try {
    const id = req.params.id;
    let query = { id: id };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { $or: [{ id: id }, { _id: id }] };
    }

    const updatedData = { ...req.body };
    updatedData.lastUpdated = 'Recently updated';

    const student = await Student.findOneAndUpdate(query, updatedData, {
      new: true,
      runValidators: true
    });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: `Student ${student.name} updated successfully!`,
      data: student
    });
  } catch (err) {
    next(err);
  }
};

/**
 * @desc    Delete student
 * @route   DELETE /api/students/:id
 * @access  Private (Admin)
 */
const deleteStudent = async (req, res, next) => {
  try {
    const id = req.params.id;
    let query = { id: id };
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      query = { $or: [{ id: id }, { _id: id }] };
    }

    const student = await Student.findOneAndDelete(query);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student not found with ID: ${id}`
      });
    }

    res.status(200).json({
      success: true,
      message: `Student ${student.name} (${student.id}) deleted successfully!`,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};
