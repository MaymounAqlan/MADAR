const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const dirFile = path.join(dir, file);
    try {
      filelist = walkSync(dirFile, filelist);
    } catch (err) {
      if (err.code === 'ENOTDIR' || err.code === 'EBADF') filelist.push(dirFile);
      else throw err;
    }
  });
  return filelist;
};

const appDir = path.join(__dirname, '../apps/web/src/app');
const allFiles = walkSync(appDir).filter(f => f.endsWith('.tsx'));

const namedExports = [
  'AdminLayout', 'DashboardLayout', 'StudentDashboard', 'CompanyDashboard', 
  'UniversityDashboard', 'JobPostingsScreen', 'ApplicationsScreen', 'SkillsScreen'
];

allFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  namedExports.forEach(named => {
    const defaultImportStr = `import ${named} from `;
    if (content.includes(defaultImportStr)) {
      content = content.replace(defaultImportStr, `import { ${named} } from `);
      changed = true;
    }
  });

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Fixed imports in', file);
  }
});
