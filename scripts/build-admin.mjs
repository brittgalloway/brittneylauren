// Builds the Sanity Studio into static/admin so the site serves it at /admin.
// Run by `npm run build:vercel` (Vercel's build command).
import { spawnSync } from 'node:child_process';
import { adminEnv } from './admin-env.mjs';

const env = adminEnv();
const run = (cmd) => {
  const r = spawnSync(cmd, { cwd: 'admin', env, stdio: 'inherit', shell: true });
  if (r.status !== 0) process.exit(r.status ?? 1);
};
run('npm install --no-audit --no-fund');
run('npx sanity build ../static/admin -y');
