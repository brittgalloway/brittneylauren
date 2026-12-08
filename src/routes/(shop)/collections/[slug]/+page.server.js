import { error } from '@sveltejs/kit';
import { getCollection, getCollectionSlugs } from '#lib/server/content.js';

// Build one page for every collection published in Sanity.
export async function entries() {
  return (await getCollectionSlugs()).map((slug) => ({ slug }));
}

export async function load({ params }) {
  const collection = await getCollection(params.slug);
  if (!collection) error(404, 'Collection not found');
  return { collection };
}
