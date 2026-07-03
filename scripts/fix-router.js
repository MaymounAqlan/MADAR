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

const dirs = [
  path.join(__dirname, '../apps/web/src/components'),
  path.join(__dirname, '../apps/web/src/layouts'),
  path.join(__dirname, '../apps/web/src/pages_old')
];

let allFiles = [];
dirs.forEach(d => {
  if (fs.existsSync(d)) allFiles = allFiles.concat(walkSync(d));
});

allFiles = allFiles.filter(f => f.endsWith('.tsx') || f.endsWith('.ts'));

allFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  if (content.includes("import { useRouter as useNavigate") || content.includes("usePathname as useLocation")) {
    content = content.replace(/import\s+\{([^}]+)\}\s+from\s+['"]next\/navigation['"];?/g, (match, imports) => {
      let customImports = [];
      let standardImports = [];
      
      if (imports.includes('useRouter as useNavigate')) customImports.push('useNavigate');
      else if (imports.includes('useRouter')) standardImports.push('useRouter');
      
      if (imports.includes('usePathname as useLocation')) customImports.push('useLocation');
      else if (imports.includes('usePathname')) standardImports.push('usePathname');
      
      if (imports.includes('useParams')) customImports.push('useParams');

      let repl = '';
      if (customImports.length > 0) {
        repl += `import { ${customImports.join(', ')} } from '@/hooks/useRouterHooks';\n`;
      }
      if (standardImports.length > 0) {
        repl += `import { ${standardImports.join(', ')} } from 'next/navigation';\n`;
      }
      
      return repl || match;
    });
    changed = true;
  }

  // Next.js Link component requires href, React Router Link uses to
  if (content.includes('<Link') && content.includes('to=')) {
    content = content.replace(/<Link([^>]+)to=/g, '<Link$1href=');
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log('Fixed router compat:', file);
  }
});
