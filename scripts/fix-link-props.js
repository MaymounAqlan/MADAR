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

  // Replace <Link to="..." with <Link href="..."
  // Using regex to catch variants like <Link to={'/path'} or <Link to={var}
  const newContent = content.replace(/<Link\s+([^>]*?)to=/g, '<Link $1href=');
  
  if (newContent !== content) {
    fs.writeFileSync(file, newContent, 'utf8');
    console.log('Fixed Link to -> href in', file);
  }
});
