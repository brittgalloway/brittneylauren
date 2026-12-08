/**
 * The website's only door to Sanity. Everything that needs content calls one
 * of these functions.
 *
 * - Normally it asks Sanity (the project ID comes from SANITY_PROJECT_ID).
 * - With SANITY_USE_FIXTURES=true it uses the sample content in fixtures.js
 *   instead. That is for tests and offline work, and it refuses to run on
 *   Vercel production so sample text can never go live by accident.
 *
 * Pages are built ahead of time, so these run during the build. While building
 * the answers are remembered, so a hundred pages don't ask Sanity a hundred times.
 */

import { createClient } from '@sanity/client';
import { building } from '$app/env';
import {
  SANITY_PROJECT_ID,
  SANITY_DATASET,
  SANITY_USE_FIXTURES,
  VERCEL_ENV
} from '$app/env/private';
import { buildChrome } from '#lib/chrome.js';
import {
  SITE_SETTINGS,
  HOME_PAGE,
  PAGE_BY_SLUG,
  PAGE_SLUGS,
  COLLECTION_BY_SLUG,
  COLLECTION_SLUGS
} from './queries.js';

const useFixtures = SANITY_USE_FIXTURES === 'true';

if (useFixtures && VERCEL_ENV === 'production') {
  throw new Error(
    'SANITY_USE_FIXTURES is set on the production deployment, which would publish sample content. Remove it in Vercel → Settings → Environment Variables.'
  );
}

let client;
function getClient() {
  if (!SANITY_PROJECT_ID) {
    throw new Error(
      'SANITY_PROJECT_ID is not set. Add it (and SANITY_DATASET) in .env locally and in Vercel → Settings → Environment Variables. To work without Sanity, set SANITY_USE_FIXTURES=true.'
    );
  }
  client ??= createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET || 'production',
    apiVersion: '2025-02-19',
    // Pages are rebuilt after every publish, so ask for the freshest data
    // rather than the cached copy, and never include drafts.
    useCdn: false,
    perspective: 'published'
  });
  return client;
}

async function run(query, params = {}) {
  if (useFixtures) {
    const { queryFixtures } = await import('./fixtures.js');
    return queryFixtures(query, params);
  }
  return getClient().fetch(query, params);
}

const memo = new Map();
function cached(key, fn) {
  if (!building) return fn();
  if (!memo.has(key)) memo.set(key, fn());
  return memo.get(key);
}

/** Header, footer and fine print, ready to draw. */
export function getChrome() {
  return cached('chrome', async () => buildChrome(await run(SITE_SETTINGS)));
}

/** Home page content, or null if nothing has been published yet. */
export function getHomePage() {
  return cached('home', () => run(HOME_PAGE));
}

export function getPage(slug) {
  return cached(`page:${slug}`, () => run(PAGE_BY_SLUG, { slug }));
}

export function getPageSlugs() {
  return cached('page-slugs', () => run(PAGE_SLUGS));
}

export function getCollection(slug) {
  return cached(`collection:${slug}`, () => run(COLLECTION_BY_SLUG, { slug }));
}

export function getCollectionSlugs() {
  return cached('collection-slugs', () => run(COLLECTION_SLUGS));
}
