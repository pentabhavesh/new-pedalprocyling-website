// Cross-platform installer: installs root, frontend and backend dependencies one after another.
const { spawnSync } = require('child_process');
const path = require('path');

const root = path.join(__dirname, '..');
const targets = [
  ['root', root],
  ['frontend', path.join(root, 'frontend')],
  ['backend', path.join(root, 'backend')],
];

for (const [name, cwd] of targets) {
  console.log(`\n=== Installing ${name} dependencies ===\n`);
  const r = spawnSync('npm', ['install', '--no-audit', '--no-fund'], { cwd, stdio: 'inherit', shell: true });
  if (r.status !== 0) {
    console.error(`\nInstall failed in ${name}. Check your internet connection and that Node.js 18+ is installed.`);
    process.exit(r.status || 1);
  }
}
console.log('\nAll done!  Now run:  npm run dev\n');
