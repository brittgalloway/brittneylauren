import { getHomePage } from '#lib/server/content.js';

export async function load() {
  return { home: await getHomePage() };
}
