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

  if (content.includes("useRouter as useNavigate") || content.includes("usePathname as useLocation")) {
    content = content.replace(/import\s+\{([^}]*useRouter as useNavigate[^}]*)\}\s+from\s+['"]next\/navigation['"];?/g, (match) => {
      return `import { useNavigate, useLocation } from '@/hooks/useRouterHooks';\n`;
    });
    changed = true;
  }

  if (content.includes('<Link') && !content.includes("import Link") && !content.includes("import { Link")) {
    content = `import Link from 'next/link';\n` + content;
    changed = true;
  }
  
  if (content.includes("import { Link } from 'react-router-dom'")) {
      content = content.replace("import { Link } from 'react-router-dom'", "import Link from 'next/link'");
      changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Fixed lints in', file);
  }
});
