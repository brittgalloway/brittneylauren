// Writes admin/seed/starter-content.ndjson from the sample documents, so a new
// Sanity dataset can start with the header, footer and home page filled in.
//   node scripts/make-seed.mjs
//   cd admin && npx sanity dataset import seed/starter-content.ndjson production
import { mkdirSync, writeFileSync } from 'node:fs';
import { documents } from '../src/lib/server/fixtures.js';

mkdirSync('admin/seed', { recursive: true });
writeFileSync('admin/seed/starter-content.ndjson', documents.map((d) => JSON.stringify(d)).join('\n') + '\n');
console.log(`Wrote ${documents.length} documents to admin/seed/starter-content.ndjson`);
