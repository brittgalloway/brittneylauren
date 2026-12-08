// URLs the website already uses for something else. A text page or collection
// with one of these slugs would clash with it.
export const RESERVED_SLUGS = [
  'coming-soon',
  'collections',
  'products',
  'shop',
  'cart',
  'checkout',
  'account',
  'search',
  'api',
  'admin'
];

export function slugRule(Rule) {
  return Rule.required().custom((value) => {
    const slug = value?.current;
    if (slug && RESERVED_SLUGS.includes(slug)) {
      return `"${slug}" is used by the website itself. Choose a different URL.`;
    }
    return true;
  });
}
