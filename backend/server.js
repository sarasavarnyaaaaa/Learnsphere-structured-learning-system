const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { connectDB, getDBStatus } = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorHandler');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware: Enable CORS for frontend integration
app.use(cors({
  origin: '*', // Allow all origins for academic local development
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

// Middleware: Body parser for JSON and URL-encoded requests
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check Endpoint (Required by Evaluation Parameter 2)
app.get('/api/health', (req, res) => {
  const dbStatus = getDBStatus();
  res.status(200).json({
    status: 'ok',
    uptime: `${process.uptime().toFixed(1)}s`,
    timestamp: new Date().toISOString(),
    server: {
      port: PORT,
      environment: process.env.NODE_ENV || 'development'
    },
    database: {
      status: dbStatus.status,
      readyState: dbStatus.readyState,
      type: dbStatus.type,
      host: dbStatus.host || 'localhost',
      name: dbStatus.name || 'learnsphere'
    },
    storageEngines: {
      mongoDb: dbStatus.isConnected ? 'Active & Connected' : 'Disconnected / Pending',
      jsonFiles: 'Active (backend/data/)'
    }
  });
});

// Root API information endpoint
app.get('/api', (req, res) => {
  res.status(200).json({
    name: 'LearnSphere – Savera Community Initiative API',
    version: '1.0.0',
    documentation: 'See README.md for endpoint specifications',
    endpoints: {
      health: 'GET /api/health',
      auth: {
        login: 'POST /api/auth/login',
        register: 'POST /api/auth/register',
        me: 'GET /api/auth/me'
      },
      mongoCRUD: {
        students: '/api/students',
        volunteers: '/api/volunteers',
        teachingSessions: '/api/teaching-sessions',
        assessments: '/api/assessments',
        homework: '/api/homework',
        stats: '/api/stats'
      },
      jsonFileStorage: {
        students: '/api/json/students',
        volunteers: '/api/json/volunteers',
        teachingSessions: '/api/json/teaching-sessions',
        assessments: '/api/json/assessments',
        homework: '/api/json/homework'
      },
      externalAPI: {
        quote: 'GET /api/external/quote',
        stemFact: 'GET /api/external/stem-fact'
      }
    }
  });
});

// Mount Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/volunteers', require('./routes/volunteerRoutes'));
app.use('/api/teaching-sessions', require('./routes/teachingRoutes'));
app.use('/api/assessments', require('./routes/assessmentRoutes'));
app.use('/api/homework', require('./routes/homeworkRoutes'));
app.use('/api/stats', require('./routes/statsRoutes'));
app.use('/api/external', require('./routes/externalApiRoutes'));
app.use('/api/json', require('./routes/jsonRoutes'));

// 404 Handler for undefined routes
app.use(notFound);

// Central Error Handler
app.use(errorHandler);

// Start Server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(` LearnSphere Backend Server Running on:`);
    console.log(` http://localhost:${PORT}`);
    console.log(` Health Check: http://localhost:${PORT}/api/health`);
    console.log(` MongoDB APIs: http://localhost:${PORT}/api/students`);
    console.log(` JSON File APIs: http://localhost:${PORT}/api/json/students`);
    console.log(` External APIs: http://localhost:${PORT}/api/external/quote`);
    console.log(`=======================================================`);
  });
}

module.exports = app;
