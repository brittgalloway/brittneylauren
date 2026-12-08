// Shared by the admin scripts. The Studio only reads variables that start with
// SANITY_STUDIO_, so this copies the website's SANITY_PROJECT_ID / SANITY_DATASET
// (from the shell, Vercel, or the root .env file) into those names.
import { existsSync } from 'node:fs';

if (existsSync('.env')) process.loadEnvFile('.env'); // existing shell values win

export function adminEnv() {
  const projectId = process.env.SANITY_STUDIO_PROJECT_ID || process.env.SANITY_PROJECT_ID;
  if (!projectId) {
    console.error('SANITY_PROJECT_ID is not set. Add it to .env (or Vercel → Environment Variables).');
    process.exit(1);
  }
  return {
    ...process.env,
    SANITY_STUDIO_PROJECT_ID: projectId,
    SANITY_STUDIO_DATASET: process.env.SANITY_STUDIO_DATASET || process.env.SANITY_DATASET || 'production'
  };
}
