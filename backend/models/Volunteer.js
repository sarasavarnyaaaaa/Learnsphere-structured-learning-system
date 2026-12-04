const mongoose = require('mongoose');

const VolunteerSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: [true, 'Volunteer name is required'],
    trim: true
  },
  initials: {
    type: String,
    default: 'VL'
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    default: 'General STEM'
  },
  college: {
    type: String,
    default: 'Collegiate Mentor'
  },
  hoursLogged: {
    type: Number,
    default: 0
  },
  sessionsCompleted: {
    type: Number,
    default: 0
  },
  totalSessionsTarget: {
    type: Number,
    default: 20
  },
  attendanceRate: {
    type: Number,
    default: 100
  },
  activeLearnersCount: {
    type: Number,
    default: 0
  },
  email: {
    type: String,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Active', 'On Leave', 'Inactive'],
    default: 'Active'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Volunteer', VolunteerSchema);
