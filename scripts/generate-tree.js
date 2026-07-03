const fs = require('fs');
const path = require('path');

function generateTree(dir, depth = 0, maxDepth = 5) {
  if (depth > maxDepth) return '';
  const files = fs.readdirSync(dir);
  let result = '';
  for (const file of files) {
    if (file === 'node_modules' || file === '.git' || file === '.next') continue;
    const fullPath = path.join(dir, file);
    const prefix = '  '.repeat(depth) + '|- ';
    result += prefix + file + '\n';
    if (fs.statSync(fullPath).isDirectory()) {
      result += generateTree(fullPath, depth + 1, maxDepth);
    }
  }
  return result;
}

const root = path.join(__dirname, '..');
const tree = generateTree(root);
const content = `# FINAL PROJECT STRUCTURE\n\n\`\`\`\nMADAR/\n${tree}\`\`\`\n`;
fs.writeFileSync(path.join(root, 'project_management', 'FINAL_PROJECT_STRUCTURE.md'), content);
console.log('Generated FINAL_PROJECT_STRUCTURE.md');
