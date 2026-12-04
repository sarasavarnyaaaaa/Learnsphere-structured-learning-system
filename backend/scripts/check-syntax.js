const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.join(__dirname, '..', '..');

function checkDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== 'node_modules') {
      checkDir(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.js')) {
      try {
        execSync(`node --check "${fullPath}"`);
        console.log(`✓ Syntax OK: ${path.relative(root, fullPath)}`);
      } catch (err) {
        console.error(`✗ Syntax ERROR in: ${fullPath}`);
        process.exit(1);
      }
    }
  }
}

console.log('--- Checking Backend Files ---');
checkDir(path.join(root, 'backend'));
console.log('--- Checking Frontend Files ---');
checkDir(path.join(root, 'frontend', 'js'));
console.log('\n>>> All JavaScript files passed syntax verification with zero errors! <<<');
