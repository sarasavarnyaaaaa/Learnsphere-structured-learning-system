const {
  readJsonFile,
  writeJsonFile,
  generateId,
  DATA_DIR
} = require('../utils/jsonFileHelper');
const path = require('path');
const fs = require('fs');

async function testJsonFileStorage() {
  console.log('=====================================================');
  console.log(' TESTING EVALUATION PARAMETER 3: LOCAL JSON STORAGE ');
  console.log('=====================================================\n');

  // 1. Read existing students.json
  const students = await readJsonFile('students.json', []);
  console.log(`✓ Read students.json: Found ${students.length} existing student records.`);

  // 2. Add test record
  const testId = generateId('SAV-TEST');
  const testStudent = {
    id: testId,
    name: 'Demonstration Test Student (JSON Engine)',
    grade: 8,
    section: 'Section B',
    school: 'Savera Campus Center',
    primaryMentor: 'Priya Sharma',
    attendance: 100,
    syllabusDone: 55,
    status: 'Active',
    lastUpdated: 'Just now (JSON Test)'
  };

  students.unshift(testStudent);
  await writeJsonFile('students.json', students);
  console.log(`✓ Created test record: ${testStudent.name} (ID: ${testId})`);

  // Verify directly on disk
  const diskData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'students.json'), 'utf8'));
  const found = diskData.find(s => s.id === testId);
  if (!found) {
    throw new Error('Test record was not found on physical disk!');
  }
  console.log(`✓ Verified record persisted on physical disk in backend/data/students.json!`);

  // 3. Update test record
  found.syllabusDone = 75;
  found.lastUpdated = 'Updated via JSON test';
  await writeJsonFile('students.json', diskData);
  console.log(`✓ Updated record: syllabusDone changed to 75%.`);

  // 4. Delete test record
  const updatedDiskData = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'students.json'), 'utf8'));
  const cleaned = updatedDiskData.filter(s => s.id !== testId);
  await writeJsonFile('students.json', cleaned);
  console.log(`✓ Cleaned up test record: students.json restored to original state.`);

  // 5. Verify all other JSON files exist and are readable
  const files = ['volunteers.json', 'teachingSessions.json', 'assessments.json', 'homework.json'];
  for (const f of files) {
    const records = await readJsonFile(f, []);
    console.log(`✓ Verified ${f}: ${records.length} records parsed safely.`);
  }

  console.log('\n>>> Parameter 3 (Local JSON Storage Engine) 100% OPERATIONAL! <<<\n');
}

testJsonFileStorage().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
