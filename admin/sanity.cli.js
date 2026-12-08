import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineCliConfig } from 'sanity/cli';

// The Studio only reads SANITY_STUDIO_* variables. This looks for the website's
// SANITY_PROJECT_ID / SANITY_DATASET (or the SANITY_STUDIO_ names) in the shell
// and in the .env files below, so there is one place to set them.
const FILES = ['.env.local', '.env', '../.env.local', '../.env'];
const NAMES = ['SANITY_STUDIO_PROJECT_ID', 'SANITY_PROJECT_ID'];
const DATASETS = ['SANITY_STUDIO_DATASET', 'SANITY_DATASET'];

function parse(file) {
  const out = {};
  const text = readFileSync(file, 'utf8').replace(/^﻿/, '');
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || m[1].startsWith('#')) continue;
    out[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2').trim();
  }
  return out;
}

function find(names) {
  for (const n of names) if (process.env[n]) return { value: process.env[n], from: 'the shell' };
  for (const f of FILES) {
    if (!existsSync(f)) continue;
    const vars = parse(f);
    for (const n of names) if (vars[n]) return { value: vars[n], from: resolve(f) };
  }
  return null;
}

const project = find(NAMES);
const dataset = find(DATASETS);

if (!project) {
  console.error(
    '\nThe Studio cannot find your Sanity project ID.\n' +
      'Add this line to the .env file in the project root (next to the main package.json):\n' +
      '  SANITY_PROJECT_ID=your-project-id\n' +
      'Looked in: ' + FILES.map((f) => resolve(f)).join(', ') + '\n'
  );
  process.exit(1);
}
console.log(`Sanity project ID ${project.value.slice(0, 3)}… found in ${project.from}`);

process.env.SANITY_STUDIO_PROJECT_ID = project.value;
process.env.SANITY_STUDIO_DATASET = dataset?.value || 'production';

export default defineCliConfig({
  // The built Studio is served from brittneylauren.com/admin.
  project: { basePath: '/admin' },
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET
  }
});
