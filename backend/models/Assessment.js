const mongoose = require('mongoose');

const AssessmentSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  date: {
    type: String,
    default: () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  },
  assessmentTitle: {
    type: String,
    required: [true, 'Assessment title is required'],
    trim: true
  },
  studentId: {
    type: String,
    required: [true, 'Student ID is required'],
    ref: 'Student'
  },
  studentName: {
    type: String,
    required: [true, 'Student name is required']
  },
  cohort: {
    type: String,
    default: 'Savera Cohort'
  },
  grade: {
    type: Number,
    default: 7
  },
  subject: {
    type: String,
    required: [true, 'Subject is required']
  },
  topic: {
    type: String,
    default: ''
  },
  score: {
    type: Number,
    required: [true, 'Score is required'],
    min: 0
  },
  total: {
    type: Number,
    required: [true, 'Total possible score is required'],
    default: 50
  },
  percentage: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Distinction', 'Mastery', 'Proficient', 'Developing', 'Flagged Remedial', 'Needs Attention'],
    default: 'Proficient'
  },
  badgeClass: {
    type: String,
    default: 'badge-success'
  },
  evaluator: {
    type: String,
    default: 'Priya Sharma'
  },
  evaluatorRole: {
    type: String,
    default: 'Volunteer Tutor'
  },
  remarks: {
    type: String,
    default: 'Assessment evaluated and recorded.'
  }
}, {
  timestamps: true
});

// Auto calculate percentage and status before saving
AssessmentSchema.pre('save', function (next) {
  if (this.total && this.total > 0) {
    this.percentage = Math.round((this.score / this.total) * 100);
  } else {
    this.percentage = 0;
  }

  if (this.percentage >= 90) {
    this.status = 'Distinction';
    this.badgeClass = 'badge-success';
  } else if (this.percentage >= 75) {
    this.status = 'Mastery';
    this.badgeClass = 'badge-success';
  } else if (this.percentage >= 50) {
    this.status = 'Developing';
    this.badgeClass = 'badge-warning';
  } else {
    this.status = 'Flagged Remedial';
    this.badgeClass = 'badge-danger';
  }
  next();
});

module.exports = mongoose.model('Assessment', AssessmentSchema);
