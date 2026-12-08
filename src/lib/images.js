/**
 * Sanity serves images from its own CDN and resizes them on request.
 * Pass the image's `url` from the query and the width you need.
 */
export function imageUrl(url, width) {
  if (!url) return '';
  return `${url}?w=${width}&auto=format`;
}
