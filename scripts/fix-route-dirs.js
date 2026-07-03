const fs = require('fs');
const path = require('path');

const base = path.join(__dirname, '../apps/web/src/app');
const renames = [
  { old: '(student)', new: 'student' },
  { old: '(company)', new: 'company' },
  { old: '(university)', new: 'university' },
  { old: '(admin)', new: 'admin' },
  { old: '(auth)', new: 'auth' }
];

renames.forEach(r => {
  const oldPath = path.join(base, r.old);
  const newPath = path.join(base, r.new);
  if (fs.existsSync(oldPath)) {
    fs.renameSync(oldPath, newPath);
    console.log(`Renamed ${r.old} to ${r.new}`);
  }
});
