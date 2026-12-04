const mongoose = require('mongoose');

const TeachingSessionSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  date: {
    type: String,
    required: [true, 'Session date is required']
  },
  time: {
    type: String,
    default: '1 Hour 30 Mins (Standard)'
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
  volunteerName: {
    type: String,
    required: [true, 'Volunteer name is required'],
    default: 'Priya Sharma'
  },
  volunteerInitials: {
    type: String,
    default: 'PS'
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    default: 'Mathematics'
  },
  room: {
    type: String,
    default: 'Room B'
  },
  chapter: {
    type: String,
    required: [true, 'Chapter/Unit is required']
  },
  topic: {
    type: String,
    default: ''
  },
  understandingText: {
    type: String,
    default: 'Got the hang of it'
  },
  understandingPercent: {
    type: Number,
    default: 80
  },
  understandingTag: {
    type: String,
    default: 'Good'
  },
  participation: {
    type: String,
    default: 'High (Active)'
  },
  handoverNote: {
    type: String,
    default: ''
  },
  stumblingBlocks: {
    type: String,
    default: ''
  },
  homeworkAssigned: {
    type: String,
    default: ''
  },
  homeworkDeadline: {
    type: String,
    default: 'Next Session'
  },
  updatedProgress: {
    type: Number,
    default: null
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('TeachingSession', TeachingSessionSchema);
