const mongoose = require('mongoose');

let isConnected = false;
let connectionInfo = {
  status: 'disconnected',
  type: 'none',
  uri: '',
  host: '',
  name: ''
};

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/learnsphere';

  try {
    console.log(`Connecting to MongoDB at: ${uri.replace(/\/\/.*@/, '//<credentials>@')}...`);
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000 // fail fast if not reachable
    });

    isConnected = true;
    connectionInfo = {
      status: 'connected',
      type: uri.includes('mongodb+srv') ? 'mongodb-atlas' : 'local-mongodb',
      uri: uri.replace(/\/\/.*@/, '//<credentials>@'),
      host: conn.connection.host,
      name: conn.connection.name
    };
    console.log(`[MongoDB] Connected successfully to ${connectionInfo.type}: ${connectionInfo.host}/${connectionInfo.name}`);
    return conn;
  } catch (err) {
    console.warn(`[MongoDB] Primary connection failed: ${err.message}`);

    // If local or Atlas MongoDB is unreachable, try in-memory MongoDB for smooth local testing/development
    try {
      console.log('[MongoDB] Attempting in-memory MongoDB fallback for testing/demo...');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      const memUri = mongod.getUri();

      const conn = await mongoose.connect(memUri);
      isConnected = true;
      connectionInfo = {
        status: 'connected',
        type: 'memory-mongodb',
        uri: memUri,
        host: conn.connection.host,
        name: conn.connection.name
      };
      console.log(`[MongoDB] Connected to in-memory fallback database: ${conn.connection.name}`);
      return conn;
    } catch (memErr) {
      console.error('[MongoDB] Both primary and in-memory connection failed:', memErr.message);
      connectionInfo = {
        status: 'disconnected',
        type: 'none',
        error: err.message
      };
      return null;
    }
  }
};

const getDBStatus = () => {
  return {
    isConnected: mongoose.connection.readyState === 1,
    readyState: mongoose.connection.readyState, // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
    ...connectionInfo
  };
};

module.exports = {
  connectDB,
  getDBStatus
};
