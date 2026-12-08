import { error } from '@sveltejs/kit';
import { getPage, getPageSlugs } from '#lib/server/content.js';

// Build one page for every text page published in Sanity.
export async function entries() {
  return (await getPageSlugs()).map((slug) => ({ slug }));
}

export async function load({ params }) {
  const page = await getPage(params.slug);
  if (!page) error(404, 'Page not found');
  return { page };
}
