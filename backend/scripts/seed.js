const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const { connectDB } = require('../config/db');
const User = require('../models/User');
const Student = require('../models/Student');
const Volunteer = require('../models/Volunteer');
const TeachingSession = require('../models/TeachingSession');
const Assessment = require('../models/Assessment');
const Homework = require('../models/Homework');
const { readJsonFile } = require('../utils/jsonFileHelper');

const DEMO_USERS = [
  {
    name: 'Academic Operations Lead',
    email: 'admin@learnsphere.com',
    password: 'admin123',
    role: 'admin',
    title: 'Savera Initiative • Campus Centre',
    department: 'Academic Governance',
    avatar: 'assets/images/admin-avatar.jpg'
  },
  {
    name: 'Priya Sharma',
    email: 'priya@learnsphere.com',
    password: 'priya123',
    role: 'volunteer',
    title: 'B.Tech 3rd Yr • Savera Math Volunteer',
    department: 'Department of Mathematics',
    avatar: 'assets/images/priya-avatar.jpg'
  }
];

const seedDatabase = async () => {
  console.log('--- LearnSphere Database Seed Initialization ---');
  await connectDB();

  try {
    // 1. Seed Users (Admin & Volunteer)
    console.log('Seeding demo users...');
    for (const userData of DEMO_USERS) {
      const existing = await User.findOne({ email: userData.email.toLowerCase() });
      if (!existing) {
        await User.create(userData);
        console.log(` Created user: ${userData.email} (${userData.role})`);
      } else {
        console.log(` User already exists: ${userData.email}`);
      }
    }

    // 2. Seed Volunteers / Mentors
    const volunteersData = await readJsonFile('volunteers.json', []);
    console.log(`Seeding ${volunteersData.length} volunteers...`);
    for (const v of volunteersData) {
      await Volunteer.findOneAndUpdate(
        { id: v.id },
        { ...v },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
    console.log(` Volunteers verified in MongoDB.`);

    // 3. Seed Students
    const studentsData = await readJsonFile('students.json', []);
    console.log(`Seeding ${studentsData.length} students...`);
    for (const s of studentsData) {
      await Student.findOneAndUpdate(
        { id: s.id },
        { ...s },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
    console.log(` Students verified in MongoDB.`);

    // 4. Seed Teaching Sessions
    const sessionsData = await readJsonFile('teachingSessions.json', []);
    console.log(`Seeding ${sessionsData.length} teaching sessions...`);
    for (const sess of sessionsData) {
      await TeachingSession.findOneAndUpdate(
        { id: sess.id },
        { ...sess },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
    console.log(` Teaching sessions verified in MongoDB.`);

    // 5. Seed Assessments
    const assessmentsData = await readJsonFile('assessments.json', []);
    console.log(`Seeding ${assessmentsData.length} assessments...`);
    for (const a of assessmentsData) {
      await Assessment.findOneAndUpdate(
        { id: a.id },
        { ...a },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
    console.log(` Assessments verified in MongoDB.`);

    // 6. Seed Homework
    const homeworkData = await readJsonFile('homework.json', []);
    console.log(`Seeding ${homeworkData.length} homework records...`);
    for (const hw of homeworkData) {
      await Homework.findOneAndUpdate(
        { id: hw.id },
        { ...hw },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
    console.log(` Homework verified in MongoDB.`);

    console.log('\n=============================================');
    console.log(' DATABASE SEEDING COMPLETED SUCCESSFULLY! ');
    console.log(' All sample records migrated to MongoDB.');
    console.log('=============================================\n');

    if (require.main === module) {
      process.exit(0);
    }
  } catch (err) {
    console.error('Database seeding failed with error:', err);
    if (require.main === module) {
      process.exit(1);
    }
    throw err;
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
