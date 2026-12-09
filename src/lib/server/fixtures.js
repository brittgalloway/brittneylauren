/**
 * Sample content, shaped exactly like documents in a Sanity dataset.
 *
 * Used for tests and for working offline (SANITY_USE_FIXTURES=true). The
 * website runs the real GROQ queries against these with groq-js, so the tests
 * exercise the same queries that run against Sanity.
 *
 * The same documents become admin/seed/starter-content.ndjson (see
 * scripts/make-seed.mjs), a starting point you can import into a new dataset.
 * The text here is placeholder copy, so edit it in the Studio before launch.
 */

import { parse, evaluate } from 'groq-js';

const ref = (id, key) => ({ _type: 'reference', _ref: id, _key: key ?? id });
const block = (key, text, style = 'normal') => ({
  _type: 'block',
  _key: key,
  style,
  markDefs: [],
  children: [{ _type: 'span', _key: `${key}-s`, text, marks: [] }]
});

const PLACEHOLDER = 'This page is a placeholder. Replace this text in the Studio.';

const collections = [
  ['letter-sets', 'Letter sets', 'green', 'Paper and envelopes, matched and ready to write.'],
  ['envelopes', 'Envelopes', 'warm', 'Envelopes for every letter you send.'],
  ['return-labels', 'Return labels', 'pink', 'Return address labels to finish an envelope.'],
  ['stickers', 'Stickers', 'blue', 'Stickers for seals, planners and the backs of envelopes.']
].map(([slug, title, theme, description]) => ({
  _id: `collection-${slug}`,
  _type: 'collection',
  title,
  slug: { _type: 'slug', current: slug },
  theme,
  description
}));

const pages = [
  ['about', 'About'],
  ['faq', 'FAQ'],
  ['shipping', 'Shipping'],
  ['returns', 'Returns'],
  ['payment', 'Payment'],
  ['accessibility', 'Accessibility'],
  ['wholesale', 'Wholesale']
].map(([slug, title]) => ({
  _id: `page-${slug}`,
  _type: 'page',
  title,
  slug: { _type: 'slug', current: slug },
  seoDescription: `${title} at Brittney Lauren Stationery.`,
  body: [block('b1', title, 'h2'), block('b2', PLACEHOLDER)]
}));

// The FAQ sample shows the text features the Studio offers: bold, links
// (including one that must be refused) and a list.
const span = (key, value, marks = []) => ({ _type: 'span', _key: key, text: value, marks });
pages
  .find((p) => p._id === 'page-faq')
  .body.push(
    {
      _type: 'block',
      _key: 'b3',
      style: 'normal',
      markDefs: [{ _type: 'link', _key: 'ok', href: 'mailto:hello@example.com' }],
      children: [span('b3a', 'Questions? '), span('b3b', 'Email us', ['strong', 'ok']), span('b3c', ' any time.')]
    },
    {
      _type: 'block',
      _key: 'b4',
      style: 'normal',
      markDefs: [{ _type: 'link', _key: 'bad', href: 'javascript:alert(1)' }],
      children: [span('b4a', 'Unsafe link', ['bad'])]
    },
    {
      _type: 'block',
      _key: 'b5',
      style: 'normal',
      listItem: 'bullet',
      level: 1,
      markDefs: [],
      children: [span('b5a', 'First point')]
    },
    {
      _type: 'block',
      _key: 'b6',
      style: 'normal',
      listItem: 'bullet',
      level: 1,
      markDefs: [],
      children: [span('b6a', 'Second point')]
    }
  );

const link = (key, pageSlug) => ({ _type: 'navLink', _key: key, reference: ref(`page-${pageSlug}`, `${key}-r`) });
const text = (key, value) => ({ _type: 'footerText', _key: key, text: value });

const siteSettings = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  siteName: 'Brittney Lauren Stationery',
  navCollections: collections.map((c) => ref(c._id, `nav-${c._id}`)),
  accountUrl: 'https://billing.stripe.com/p/login/placeholder',
  instagramUrl: 'https://www.instagram.com/',
  footerColumns: [
    {
      _type: 'footerColumn',
      _key: 'contact',
      title: 'Contact us',
      items: [
        text('hours', 'Hours: add your opening hours in Site settings'),
        link('faq', 'faq'),
        text('po', 'PO Box: add your address in Site settings'),
        link('about', 'about')
      ]
    },
    {
      _type: 'footerColumn',
      _key: 'policies',
      title: 'Policies',
      items: [
        link('shipping', 'shipping'),
        link('returns', 'returns'),
        link('payment', 'payment'),
        link('accessibility', 'accessibility')
      ]
    },
    {
      _type: 'footerColumn',
      _key: 'collections',
      title: 'Collections',
      includeNavCollections: true,
      items: [link('wholesale', 'wholesale')]
    }
  ],
  finePrint: {
    copyrightHolder: 'Brittney Lauren',
    paymentMethods: ['visa', 'mastercard', 'amex', 'discover', 'apple-pay', 'google-pay'],
    poweredBy: [
      { _type: 'poweredByItem', _key: 'stripe', name: 'Stripe', url: 'https://stripe.com' },
      { _type: 'poweredByItem', _key: 'sanity', name: 'Sanity', url: 'https://www.sanity.io' },
      { _type: 'poweredByItem', _key: 'vercel', name: 'Vercel', url: 'https://vercel.com' }
    ]
  }
};

const homePage = {
  _id: 'homePage',
  _type: 'homePage',
  flapText: 'for those that share love',
  featuredHeading: 'Shop',
  featuredCollections: collections.map((c) => ref(c._id, `feat-${c._id}`)),
  storyHeading: 'Made for handwriting',
  storyBody: [
    block(
      's1',
      'A dear friend is going through a life milestone, your sister just got her first apartment, or maybe you are just thinking of someone.'
    ),
    block(
      's2',
      'You want a style that fits the mood, and stationery that lets you write your sincere, playful, honest, thoughtful words.'
    ),
    block('s3', 'Maybe you just like unique stationery that can fit you and your wide social circle.')
  ],
  seoDescription: 'Letter sets, envelopes, return labels and stickers from Brittney Lauren Stationery.'
};

/** Every sample document, as a Sanity dataset would hold them. */
export const documents = [siteSettings, homePage, ...collections, ...pages];

/** Runs a GROQ query against the sample documents. */
export async function queryFixtures(query, params = {}) {
  const tree = parse(query, { params });
  const result = await evaluate(tree, { dataset: documents, params });
  return result.get();
}