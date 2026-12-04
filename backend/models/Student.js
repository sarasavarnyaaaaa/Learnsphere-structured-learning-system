const mongoose = require('mongoose');

const SubjectCurriculumSchema = new mongoose.Schema({
  name: { type: String, required: true },
  icon: { type: String, default: 'fa-book' },
  percentage: { type: Number, default: 0 },
  status: { type: String, default: 'Starting' },
  chaptersDone: { type: Number, default: 0 },
  totalChapters: { type: Number, default: 10 },
  currentTopic: { type: String, default: 'Foundational Review' },
  lastTaught: { type: String, default: 'Today' },
  mentor: { type: String, default: 'Unassigned' }
}, { _id: false });

const StudentSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true
  },
  initials: {
    type: String,
    default: 'ST'
  },
  badgeColor: {
    type: String,
    default: 'teal'
  },
  grade: {
    type: Number,
    required: [true, 'Grade is required'],
    min: 1,
    max: 12
  },
  gradeBand: {
    type: String,
    default: 'Grade 5-8'
  },
  section: {
    type: String,
    default: 'Section A'
  },
  school: {
    type: String,
    default: 'Savera Campus Center'
  },
  enrolled: {
    type: String,
    default: () => `Today (${new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' })})`
  },
  primaryMentor: {
    type: String,
    default: 'Unassigned'
  },
  weekendMentor: {
    type: String,
    default: 'TBD'
  },
  campusCenter: {
    type: String,
    default: 'OA L01'
  },
  attendance: {
    type: Number,
    default: 100
  },
  attendancePresent: {
    type: Number,
    default: 1
  },
  attendanceTotal: {
    type: Number,
    default: 1
  },
  syllabusDone: {
    type: Number,
    default: 10
  },
  syllabusUnitsDone: {
    type: Number,
    default: 1
  },
  syllabusTotalUnits: {
    type: Number,
    default: 20
  },
  avgScore: {
    type: Number,
    default: 75
  },
  status: {
    type: String,
    enum: ['Active', 'Needs Support', 'Pending Volunteer', 'Thriving', 'Flagged Remedial'],
    default: 'Active'
  },
  stage: {
    type: String,
    default: 'Stage 1/5'
  },
  assignedVolunteer: {
    type: String,
    default: 'Unassigned'
  },
  volunteerKey: {
    type: String,
    default: 'Unassigned'
  },
  enrolledSubjects: {
    type: [String],
    default: ['Mathematics', 'Science']
  },
  lastUpdated: {
    type: String,
    default: 'Recently'
  },
  coordinatorNotes: {
    type: String,
    default: 'Newly registered learner.'
  },
  attentionStatus: {
    type: String,
    default: 'Active and attending sessions regularly.'
  },
  avatar: {
    type: String,
    default: 'assets/images/rahul-avatar.jpg'
  },
  subjectCurriculum: {
    type: [SubjectCurriculumSchema],
    default: []
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', StudentSchema);
