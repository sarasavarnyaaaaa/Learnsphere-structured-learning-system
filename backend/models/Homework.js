const mongoose = require('mongoose');

const HomeworkSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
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
  grade: {
    type: Number,
    default: 7
  },
  subject: {
    type: String,
    required: [true, 'Subject is required']
  },
  title: {
    type: String,
    required: [true, 'Homework title is required'],
    trim: true
  },
  details: {
    type: String,
    default: ''
  },
  assignedDate: {
    type: String,
    default: () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  },
  dueDate: {
    type: String,
    default: 'Next Session'
  },
  status: {
    type: String,
    default: 'Pending'
  },
  badgeClass: {
    type: String,
    default: 'badge-warning'
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  progressInfo: {
    type: String,
    default: 'Worksheet'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Homework', HomeworkSchema);
