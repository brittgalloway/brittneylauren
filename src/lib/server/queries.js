/**
 * Every question the website asks Sanity, written in GROQ.
 *
 * Each query returns exactly the shape the components use, so nothing else in
 * the site needs to know how the content is stored. The queries are tested
 * against sample documents in content.test.js.
 */

// The fields of a link (see the "navLink" type in the Studio). The label falls
// back to the title of the page or collection it points at, and the URL is
// worked out from the slug, so renaming a page's URL fixes every link to it.
const LINK_FIELDS = /* groq */ `
  "label": coalesce(label, reference->title),
  "href": select(
    reference->_type == "page" => "/" + reference->slug.current,
    reference->_type == "collection" => "/collections/" + reference->slug.current,
    url
  ),
  "external": !defined(reference) && defined(url)
`;

// A collection shown as a link or tile.
const COLLECTION_LINK = /* groq */ `{
  "label": title,
  "href": "/collections/" + slug.current,
  description,
  theme
}`;

export const SITE_SETTINGS = /* groq */ `
*[_id == "siteSettings"][0]{
  siteName,
  accountUrl,
  "nav": navCollections[]->${COLLECTION_LINK},
  "columns": footerColumns[]{
    title,
    includeNavCollections,
    "items": items[]{
      _type == "footerText" => { "kind": "text", text },
      _type == "navLink" => { "kind": "link", ${LINK_FIELDS} }
    }
  },
  "finePrint": finePrint{
    copyrightHolder,
    paymentMethods,
    "poweredBy": poweredBy[]{ name, url }
  }
}`;

export const HOME_PAGE = /* groq */ `
*[_id == "homePage"][0]{
  heroHeadline,
  heroSubheading,
  seoDescription,
  "cta": heroCta{ ${LINK_FIELDS} },
  "heroImage": heroImage{
    "url": asset->url,
    alt,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height
  },
  featuredHeading,
  "featured": featuredCollections[]->${COLLECTION_LINK},
  storyHeading,
  storyBody
}`;

export const PAGE_BY_SLUG = /* groq */ `
*[_type == "page" && slug.current == $slug][0]{
  title,
  seoDescription,
  body
}`;

export const PAGE_SLUGS = /* groq */ `
*[_type == "page" && defined(slug.current)].slug.current`;

export const COLLECTION_BY_SLUG = /* groq */ `
*[_type == "collection" && slug.current == $slug][0]{
  "label": title,
  description,
  theme
}`;

export const COLLECTION_SLUGS = /* groq */ `
*[_type == "collection" && defined(slug.current)].slug.current`;
