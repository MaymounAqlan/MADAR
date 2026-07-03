const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  if (!fs.existsSync(dir)) return filelist;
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

const dirs = [
  path.join(__dirname, '../apps/web/src/i18n'),
  path.join(__dirname, '../apps/web/src/theme')
];

let allFiles = [];
dirs.forEach(d => allFiles = allFiles.concat(walkSync(d)));

allFiles = allFiles.filter(f => f.endsWith('.tsx') || f.endsWith('.ts'));

allFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  if (!content.includes('"use client"') && !content.includes("'use client'")) {
    content = '"use client";\n' + content;
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Migrated:', file);
  }
});
