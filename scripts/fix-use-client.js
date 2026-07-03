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

const appDir = path.join(__dirname, '../apps/web/src');
const allFiles = walkSync(appDir).filter(f => f.endsWith('.tsx') || f.endsWith('.ts'));

allFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  // If "use client"; is anywhere in the first few lines but not the very first line, move it to the top.
  if (content.includes('"use client";') || content.includes("'use client';")) {
    const lines = content.split('\n');
    let useClientIndex = -1;
    
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes('"use client"') || lines[i].includes("'use client'")) {
        useClientIndex = i;
        break;
      }
    }
    
    if (useClientIndex > 0) {
      // Remove it from its current position
      const useClientLine = lines.splice(useClientIndex, 1)[0];
      // Put it at the top
      lines.unshift(useClientLine);
      content = lines.join('\n');
      changed = true;
    }
  }

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Fixed "use client" in', file);
  }
});
