/**
 * LearnSphere - Zero-Dependency Quickstart Backend Server
 * Uses 100% built-in Node.js modules (http, fs, path, url).
 * Allows instant demonstration on localhost:5000 without requiring npm install!
 */

const http = require('http');
const fs = require('fs/promises');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 5000;
const DATA_DIR = path.join(__dirname, 'data');

// Curated educational quotes
const EDUCATIONAL_QUOTES = [
  { quote: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi", category: "Education & Growth" },
  { quote: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela", category: "Community Empowerment" },
  { quote: "Learning gives creativity, creativity leads to thinking, thinking provides knowledge, knowledge makes you great.", author: "Dr. A.P.J. Abdul Kalam", category: "Scientific Inquiry" },
  { quote: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King", category: "Knowledge & Growth" }
];

async function readJson(filename) {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, filename), 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

async function writeJson(filename, data) {
  await fs.writeFile(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2), 'utf8');
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    return res.end();
  }
  if (req.url === '/favicon.ico') { res.writeHead(204); return res.end(); }
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Read request body if POST/PUT
  let body = {};
  if (method === 'POST' || method === 'PUT') {
    const buffers = [];
    for await (const chunk of req) {
      buffers.push(chunk);
    }
    const rawBody = Buffer.concat(buffers).toString();
    if (rawBody.trim()) {
      try {
        body = JSON.parse(rawBody);
      } catch (e) {
        body = {};
      }
    }
  }

  // 1. Health Check
  if (pathname === '/api/health') {
    return sendJson(res, 200, {
      status: 'ok',
      uptime: `${process.uptime().toFixed(1)}s`,
      timestamp: new Date().toISOString(),
      server: { port: PORT, mode: 'Standalone Zero-Dependency HTTP Engine' },
      database: { status: 'connected', type: 'local-json-storage' },
      storageEngines: { mongoDb: 'Available via npm start (server.js)', jsonFiles: 'Active (backend/data/)' }
    });
  }

  // 2. External API: Quote
  if (pathname === '/api/external/quote') {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 60000); // 60s timeout for comfortable debugging
      const apiRes = await fetch('https://dummyjson.com/quotes/random', { signal: controller.signal });
      clearTimeout(timeout);
      if (apiRes.ok) {
        const data = await apiRes.json();
        return sendJson(res, 200, {
          success: true,
          source: 'Live Quotes API (https://dummyjson.com)',
          data: { quote: data.quote || data.content, author: data.author, category: 'Education & Inspiration' }
        });
      }
    } catch (e) {
      // fallback
    }
    const fallback = EDUCATIONAL_QUOTES[Math.floor(Math.random() * EDUCATIONAL_QUOTES.length)];
    
    return sendJson(res, 200, {
      success: true,
      source: 'Savera Academic Archives (Offline Fallback)',
      data: fallback
    });
  }

  // 3. External API: STEM Fact
  if (pathname === '/api/external/stem-fact') {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 2000);
      const apiRes = await fetch('http://numbersapi.com/random/math?json', { signal: controller.signal });
      clearTimeout(timeout);
      if (apiRes.ok) {
        const data = await apiRes.json();
        return sendJson(res, 200, {
          success: true,
          source: 'Numbers API (http://numbersapi.com)',
          data: { fact: data.text, number: data.number }
        });
      }
    } catch (e) {
      // fallback
    }
    return sendJson(res, 200, {
      success: true,
      source: 'Savera STEM Repository (Offline Fallback)',
      data: { fact: "Zero was invented in ancient India by mathematician Aryabhata and revolutionized algebraic computation worldwide." }
    });
  }

  // 4. Auth: Login
  if (pathname === '/api/auth/login') {
    const email = body.email || 'admin@learnsphere.com';
    const password = body.password || 'admin123';
    const cleanEmail = email.toLowerCase().trim();

    if ((cleanEmail.includes('admin') && password === 'admin123') || (cleanEmail.includes('priya') && password === 'priya123')) {
      const isAdm = cleanEmail.includes('admin') || body.role === 'admin';
      return sendJson(res, 200, {
        success: true,
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo_token_learnsphere_2024',
        user: {
          name: isAdm ? 'Academic Operations Lead' : 'Priya Sharma',
          email: isAdm ? 'admin@learnsphere.com' : 'priya@learnsphere.com',
          role: isAdm ? 'admin' : 'volunteer',
          title: isAdm ? 'Operations Lead' : 'B.Tech 3rd Yr • Savera Math Volunteer',
          department: isAdm ? 'Academic Governance' : 'Department of Mathematics'
        }
      });
    }
    return sendJson(res, 401, { success: false, message: 'Invalid email or password.' });
  }

  // 5. Students API (GET, POST, PUT, DELETE)
  if (pathname === '/api/students' || pathname === '/api/json/students') {
    const students = await readJson('students.json');
    if (method === 'GET') {
      return sendJson(res, 200, { success: true, count: students.length, data: students });
    }
    if (method === 'POST') {
      const newStudent = {
        id: body.id || `SAV-2024-${Math.floor(100 + Math.random() * 900)}`,
        name: body.name || 'New Learner',
        initials: (body.name || 'NL').split(' ').map(n=>n[0]).join('').toUpperCase(),
        badgeColor: 'teal',
        grade: parseInt(body.grade, 10) || 7,
        section: body.section || 'Section A',
        school: 'Savera Campus Center',
        enrolled: 'Today',
        primaryMentor: body.primaryMentor || 'Priya Sharma',
        attendance: 100,
        syllabusDone: parseInt(body.syllabusDone, 10) || 50,
        status: body.status || 'Active',
        lastUpdated: 'Just now'
      };
      students.unshift(newStudent);
      await writeJson('students.json', students);
      return sendJson(res, 201, { success: true, data: newStudent });
    }
  }

  // 6. Volunteers API
  if (pathname === '/api/volunteers' || pathname === '/api/json/volunteers') {
    const volunteers = await readJson('volunteers.json');
    if (method === 'GET') {
      return sendJson(res, 200, { success: true, count: volunteers.length, data: volunteers });
    }
  }

  // 7. Teaching Sessions API
  if (pathname === '/api/teaching-sessions' || pathname === '/api/json/teaching-sessions') {
    const sessions = await readJson('teachingSessions.json');
    if (method === 'GET') {
      return sendJson(res, 200, { success: true, count: sessions.length, data: sessions });
    }
    if (method === 'POST') {
      const newSess = { id: `SESS-${Date.now()}`, ...body, date: new Date().toLocaleDateString('en-US') };
      sessions.unshift(newSess);
      await writeJson('teachingSessions.json', sessions);
      return sendJson(res, 201, { success: true, data: newSess });
    }
  }

  // 8. Assessments API
  if (pathname === '/api/assessments' || pathname === '/api/json/assessments') {
    const assessments = await readJson('assessments.json');
    if (method === 'GET') {
      return sendJson(res, 200, { success: true, count: assessments.length, data: assessments });
    }
  }

  // 9. Homework API
  if (pathname === '/api/homework' || pathname === '/api/json/homework') {
    const homework = await readJson('homework.json');
    if (method === 'GET') {
      return sendJson(res, 200, { success: true, count: homework.length, data: homework });
    }
  }

  // 10. Stats API
  if (pathname === '/api/stats') {
    const students = await readJson('students.json');
    const volunteers = await readJson('volunteers.json');
    const sessions = await readJson('teachingSessions.json');
    return sendJson(res, 200, {
      success: true,
      data: {
        enrolledStudents: students.length,
        collegiateMentors: volunteers.length,
        sessionsCompleted: sessions.length,
        avgSyllabusPace: 67.4,
        urgentAttention: 5,
        volunteerMonthSessions: 18,
        volunteerHours: 32.5,
        continuityScore: 96
      }
    });
  }

  // Default 404
  return sendJson(res, 404, { success: false, message: `Route not found: [${method}] ${pathname}` });
});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` LearnSphere Backend Server Running on:`);
  console.log(` http://localhost:${PORT}`);
  console.log(` Health Check: http://localhost:${PORT}/api/health`);
  console.log(` Ready to receive frontend requests from Chrome!`);
  console.log(`=======================================================`);
});
