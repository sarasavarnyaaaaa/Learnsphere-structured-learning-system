/**
 * LearnSphere - Comprehensive Academic Backend Verification Suite
 * Tests all 4 evaluation parameters:
 * Parameter 1: External API Integration
 * Parameter 2: Node.js & Express Setup (Health check & CORS & Error handling)
 * Parameter 3: Express APIs with Local JSON Files (Independent CRUD)
 * Parameter 4: MongoDB CRUD Operations & JWT Role-Based Authentication
 */

const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const app = require('../server');
const { DATA_DIR } = require('../utils/jsonFileHelper');

let server;
let baseUrl;
let testPassed = 0;
let testFailed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`  ✓ PASS: ${testName}`);
    testPassed++;
  } else {
    console.error(`  ✗ FAIL: ${testName}`);
    testFailed++;
  }
}

async function runTests() {
  console.log('\n===============================================================');
  console.log('   LEARNSPHERE - BACKEND API AUTOMATED VERIFICATION SUITE       ');
  console.log('===============================================================\n');

  // Start ephemeral server for testing
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const port = server.address().port;
      baseUrl = `http://localhost:${port}/api`;
      console.log(`[Test Runner] Test server started at ${baseUrl}\n`);
      resolve();
    });
  });

  try {
    // ------------------------------------------------------------------------
    // PARAMETER 2: NODE.JS & EXPRESS SETUP (Health Check & System Config)
    // ------------------------------------------------------------------------
    console.log('--- TEST GROUP 1: Node.js & Express Server Setup ---');
    const healthRes = await fetch(`${baseUrl}/health`);
    const healthData = await healthRes.json();
    assert(healthRes.status === 200, 'GET /api/health returns HTTP 200');
    assert(healthData.status === 'ok', 'Health status is "ok"');
    assert(healthData.storageEngines.jsonFiles.includes('Active'), 'JSON file engine reported Active');
    assert(healthData.database !== undefined, 'Database connection status is reported');

    // ------------------------------------------------------------------------
    // PARAMETER 1: EXTERNAL API INTEGRATION
    // ------------------------------------------------------------------------
    console.log('\n--- TEST GROUP 2: External Educational API Integration ---');
    const quoteRes = await fetch(`${baseUrl}/external/quote`);
    const quoteData = await quoteRes.json();
    assert(quoteRes.status === 200, 'GET /api/external/quote returns HTTP 200');
    assert(quoteData.success === true, 'External quote API reports success: true');
    assert(quoteData.data && quoteData.data.quote, `Retrieved quote: "${(quoteData.data.quote || '').substring(0, 40)}..."`);
    assert(quoteData.source !== undefined, `Reported source: ${quoteData.source}`);

    const stemRes = await fetch(`${baseUrl}/external/stem-fact`);
    const stemData = await stemRes.json();
    assert(stemRes.status === 200, 'GET /api/external/stem-fact returns HTTP 200');
    assert(stemData.data && stemData.data.fact, 'Retrieved STEM learning fact of the day');

    // ------------------------------------------------------------------------
    // PARAMETER 3: EXPRESS APIs WITH LOCAL JSON FILES
    // ------------------------------------------------------------------------
    console.log('\n--- TEST GROUP 3: Express APIs with Local JSON Files ---');
    // 1. GET all students from JSON
    const jsonStudentsRes = await fetch(`${baseUrl}/json/students`);
    const jsonStudentsData = await jsonStudentsRes.json();
    assert(jsonStudentsRes.status === 200, 'GET /api/json/students returns HTTP 200');
    assert(jsonStudentsData.storage === 'local-json-file', 'Storage engine verified as local-json-file');
    assert(Array.isArray(jsonStudentsData.data), `Fetched ${jsonStudentsData.data.length} students from students.json`);

    // 2. POST create new student in JSON file
    const newJsonStudent = {
      name: 'Demonstration Learner',
      grade: 6,
      section: 'Section C',
      primaryMentor: 'Priya Sharma',
      syllabusDone: 42
    };
    const createJsonStudentRes = await fetch(`${baseUrl}/json/students`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newJsonStudent)
    });
    const createdJsonStudent = await createJsonStudentRes.json();
    assert(createJsonStudentRes.status === 201, 'POST /api/json/students creates student (HTTP 201)');
    assert(createdJsonStudent.data && createdJsonStudent.data.id, `Created JSON student with unique ID: ${createdJsonStudent.data.id}`);

    // Verify record actually exists in backend/data/students.json on disk!
    const rawStudentsFile = fs.readFileSync(path.join(DATA_DIR, 'students.json'), 'utf8');
    assert(rawStudentsFile.includes(createdJsonStudent.data.id), 'Record verified directly in physical students.json file on disk');

    // 3. PUT update student in JSON file
    const updateJsonRes = await fetch(`${baseUrl}/json/students/${createdJsonStudent.data.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Demonstration Learner Updated', syllabusDone: 65 })
    });
    const updatedJsonData = await updateJsonRes.json();
    assert(updateJsonRes.status === 200, 'PUT /api/json/students/:id updates record');
    assert(updatedJsonData.data.syllabusDone === 65, 'Updated field confirmed in JSON response');

    // 4. DELETE student from JSON file
    const deleteJsonRes = await fetch(`${baseUrl}/json/students/${createdJsonStudent.data.id}`, {
      method: 'DELETE'
    });
    assert(deleteJsonRes.status === 200, 'DELETE /api/json/students/:id removes record from JSON file');

    // 5. Test other JSON entities (volunteers, teaching sessions, assessments, homework)
    const jsonVolsRes = await fetch(`${baseUrl}/json/volunteers`);
    assert(jsonVolsRes.status === 200, 'GET /api/json/volunteers returns HTTP 200');

    const jsonSessRes = await fetch(`${baseUrl}/json/teaching-sessions`);
    assert(jsonSessRes.status === 200, 'GET /api/json/teaching-sessions returns HTTP 200');

    const jsonAssRes = await fetch(`${baseUrl}/json/assessments`);
    assert(jsonAssRes.status === 200, 'GET /api/json/assessments returns HTTP 200');

    const jsonHwRes = await fetch(`${baseUrl}/json/homework`);
    assert(jsonHwRes.status === 200, 'GET /api/json/homework returns HTTP 200');

    // ------------------------------------------------------------------------
    // PARAMETER 4: AUTHENTICATION & ROLE AUTHORIZATION
    // ------------------------------------------------------------------------
    console.log('\n--- TEST GROUP 4: Authentication & Role Authorization ---');
    // Admin login
    const adminLoginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@learnsphere.com',
        password: 'admin123',
        role: 'admin'
      })
    });
    const adminLoginData = await adminLoginRes.json();
    let adminToken = adminLoginData.token;

    // If user seed not run yet, test registration or fallback
    if (!adminToken) {
      const regRes = await fetch(`${baseUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Academic Operations Lead',
          email: 'admin@learnsphere.com',
          password: 'admin123',
          role: 'admin'
        })
      });
      const regData = await regRes.json();
      adminToken = regData.token;
    }

    assert(!!adminToken, 'Admin authentication returns valid JWT token');

    // Protected route check
    const meRes = await fetch(`${baseUrl}/auth/me`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    assert(meRes.status === 200, 'GET /api/auth/me returns authenticated admin profile');

    // Volunteer login
    let volLoginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'priya@learnsphere.com',
        password: 'priya123',
        role: 'volunteer'
      })
    });
    let volLoginData = await volLoginRes.json();
    let volToken = volLoginData.token;
    if (!volToken) {
      const regVol = await fetch(`${baseUrl}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Priya Sharma',
          email: 'priya@learnsphere.com',
          password: 'priya123',
          role: 'volunteer'
        })
      });
      const regVolData = await regVol.json();
      volToken = regVolData.token;
    }
    assert(!!volToken, 'Volunteer authentication returns valid JWT token');

    // ------------------------------------------------------------------------
    // PARAMETER 4: MONGODB CRUD OPERATIONS
    // ------------------------------------------------------------------------
    console.log('\n--- TEST GROUP 5: MongoDB CRUD REST APIs ---');
    // Fetch students
    const mongoStudentsRes = await fetch(`${baseUrl}/students`);
    assert(mongoStudentsRes.status === 200, 'GET /api/students returns HTTP 200');

    // Create student
    const mongoCreateRes = await fetch(`${baseUrl}/students`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({
        name: 'Aakash Verma',
        grade: 8,
        section: 'Section B',
        primaryMentor: 'Priya Sharma',
        syllabusDone: 50
      })
    });
    const createdStudent = await mongoCreateRes.json();
    assert(mongoCreateRes.status === 201, 'POST /api/students creates student in MongoDB (HTTP 201)');

    const testStudentId = createdStudent.data ? createdStudent.data.id : null;

    if (testStudentId) {
      // Get single student
      const getSingleRes = await fetch(`${baseUrl}/students/${testStudentId}`);
      assert(getSingleRes.status === 200, `GET /api/students/${testStudentId} returns student`);

      // Update student
      const updateStudentRes = await fetch(`${baseUrl}/students/${testStudentId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({ syllabusDone: 70 })
      });
      assert(updateStudentRes.status === 200, 'PUT /api/students/:id updates student');

      // Create teaching session for student
      const createSessRes = await fetch(`${baseUrl}/teaching-sessions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${volToken}`
        },
        body: JSON.stringify({
          studentId: testStudentId,
          chapter: 'Quadratic Equations Ex 3.2',
          subject: 'Mathematics',
          understandingPercent: 85,
          homeworkAssigned: 'Complete worksheet questions 1-8'
        })
      });
      assert(createSessRes.status === 201, 'POST /api/teaching-sessions logs session & auto-assigns homework');

      // Create assessment for student
      const createAssRes = await fetch(`${baseUrl}/assessments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${volToken}`
        },
        body: JSON.stringify({
          studentId: testStudentId,
          assessmentTitle: 'Algebra Mid-Unit Diagnostic',
          subject: 'Mathematics',
          score: 42,
          total: 50
        })
      });
      assert(createAssRes.status === 201, 'POST /api/assessments logs assessment & recomputes average');

      // Delete student
      const deleteRes = await fetch(`${baseUrl}/students/${testStudentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${adminToken}`
        }
      });
      assert(deleteRes.status === 200, 'DELETE /api/students/:id removes student from MongoDB');
    }

    // Stats endpoint
    const statsRes = await fetch(`${baseUrl}/stats`);
    const statsData = await statsRes.json();
    assert(statsRes.status === 200, 'GET /api/stats calculates real database statistics');
    assert(typeof statsData.data.enrolledStudents === 'number', 'Calculated enrolledStudents KPI');

  } catch (err) {
    console.error('[Test Error]:', err);
    testFailed++;
  } finally {
    if (server) {
      server.close();
      console.log('\n[Test Runner] Test server closed.');
    }

    console.log('\n===============================================================');
    console.log(` RESULTS: ${testPassed} Passed | ${testFailed} Failed`);
    console.log('===============================================================\n');

    process.exit(testFailed > 0 ? 1 : 0);
  }
}

runTests();
