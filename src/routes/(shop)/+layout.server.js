import { getChrome } from '#lib/server/content.js';

export async function load() {
  return { chrome: await getChrome() };
}
