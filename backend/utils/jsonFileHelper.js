const fs = require('fs/promises');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

// Simple in-memory promise queues per file to serialize writes and prevent concurrent corruption
const writeQueues = {};

/**
 * Ensure data directory exists
 */
async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error('Error creating data directory:', err);
  }
}

/**
 * Safely read a JSON file
 * @param {string} filename e.g. 'students.json'
 * @param {Array} defaultFallback default array if file does not exist
 */
async function readJsonFile(filename, defaultFallback = []) {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);

  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    if (!raw.trim()) {
      return defaultFallback;
    }
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') {
      // File doesn't exist yet, initialize it with fallback
      await writeJsonFile(filename, defaultFallback);
      return defaultFallback;
    }
    console.error(`Error reading ${filename}:`, err.message);
    throw new Error(`Failed to read JSON data from ${filename}: ${err.message}`);
  }
}

/**
 * Safely and atomically write data to a JSON file
 * Uses a serialized queue and atomic write (write to temp file then rename)
 * @param {string} filename
 * @param {any} data
 */
async function writeJsonFile(filename, data) {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  const tempPath = `${filePath}.tmp.${Date.now()}_${Math.random().toString(36).substring(7)}`;

  if (!writeQueues[filename]) {
    writeQueues[filename] = Promise.resolve();
  }

  // Queue write operation
  writeQueues[filename] = writeQueues[filename].then(async () => {
    try {
      const jsonContent = JSON.stringify(data, null, 2);
      await fs.writeFile(tempPath, jsonContent, 'utf-8');
      await fs.rename(tempPath, filePath);
    } catch (err) {
      try {
        await fs.unlink(tempPath);
      } catch (cleanErr) {
        // ignore cleanup error
      }
      console.error(`Error writing to ${filename}:`, err.message);
      throw new Error(`Failed to write JSON data to ${filename}: ${err.message}`);
    }
  });

  return writeQueues[filename];
}

/**
 * Generate a unique ID for JSON records
 * @param {string} prefix e.g. 'SAV', 'MENT', 'SESS', 'ASS', 'HW'
 */
function generateId(prefix = 'REC') {
  return `${prefix}-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
}

module.exports = {
  readJsonFile,
  writeJsonFile,
  generateId,
  DATA_DIR
};
