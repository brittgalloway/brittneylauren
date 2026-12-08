// Runs the Studio locally at http://localhost:3333/admin (npm run admin).
import { spawnSync } from 'node:child_process';
import { adminEnv } from './admin-env.mjs';

const r = spawnSync('npx sanity dev --port 3333', { cwd: 'admin', env: adminEnv(), stdio: 'inherit', shell: true });
process.exit(r.status ?? 0);
