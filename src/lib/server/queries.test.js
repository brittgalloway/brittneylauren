import { describe, it, expect } from 'vitest';
import {
  SITE_SETTINGS,
  HOME_PAGE,
  PAGE_BY_SLUG,
  PAGE_SLUGS,
  COLLECTION_BY_SLUG,
  COLLECTION_SLUGS
} from './queries.js';
import { documents, queryFixtures } from './fixtures.js';

describe('SITE_SETTINGS', () => {
  it('lists the menu collections in order, with their URLs', async () => {
    const settings = await queryFixtures(SITE_SETTINGS);
    expect(settings.nav.map((n) => n.label)).toEqual(['Letter sets', 'Envelopes', 'Return labels', 'Stickers']);
    expect(settings.nav[0]).toMatchObject({ href: '/collections/letter-sets', theme: 'green' });
  });

  it('resolves footer links to page URLs and keeps text lines as text', async () => {
    const { columns } = await queryFixtures(SITE_SETTINGS);
    const contact = columns.find((c) => c.title === 'Contact us');
    expect(contact.items.map((i) => i.kind)).toEqual(['text', 'link', 'text', 'link']);
    expect(contact.items[1]).toMatchObject({ label: 'FAQ', href: '/faq', external: false });
  });

  it('uses an external URL when a link has no page', async () => {
    const docs = structuredClone(documents);
    const settings = docs.find((d) => d._id === 'siteSettings');
    settings.footerColumns[1].items = [
      { _type: 'navLink', _key: 'x', label: 'Instagram', url: 'https://instagram.com/example' }
    ];
    const { parse, evaluate } = await import('groq-js');
    const out = await (await evaluate(parse(SITE_SETTINGS), { dataset: docs })).get();
    expect(out.columns[1].items[0]).toEqual({
      kind: 'link',
      label: 'Instagram',
      href: 'https://instagram.com/example',
      external: true
    });
  });

  it('returns the fine print', async () => {
    const { finePrint } = await queryFixtures(SITE_SETTINGS);
    expect(finePrint.paymentMethods).toContain('visa');
    expect(finePrint.poweredBy[0]).toMatchObject({ name: 'Stripe', url: 'https://stripe.com' });
  });
});

describe('HOME_PAGE', () => {
  it('returns the flap text, the featured collections and the story', async () => {
    const home = await queryFixtures(HOME_PAGE);
    expect(home.flapText).toBe('for those that share love');
    expect(home.featuredHeading).toBe('Shop');
    expect(home.featured).toHaveLength(4);
    expect(home.featured[0]).toMatchObject({ label: 'Letter sets', href: '/collections/letter-sets' });
    expect(home.storyBody).toHaveLength(3);
  });

  it('no longer has any hero fields', async () => {
    const home = await queryFixtures(HOME_PAGE);
    expect(Object.keys(home)).not.toContain('heroHeadline');
    expect(Object.keys(home)).not.toContain('heroImage');
  });
});

describe('pages and collections', () => {
  it('finds a page by its slug, and returns null for an unknown one', async () => {
    const page = await queryFixtures(PAGE_BY_SLUG, { slug: 'faq' });
    expect(page.title).toBe('FAQ');
    expect(page.body.length).toBeGreaterThan(0);
    expect(await queryFixtures(PAGE_BY_SLUG, { slug: 'nope' })).toBeNull();
  });

  it('lists every page and collection slug', async () => {
    expect(await queryFixtures(PAGE_SLUGS)).toEqual(
      expect.arrayContaining(['about', 'faq', 'shipping', 'returns', 'payment', 'accessibility', 'wholesale'])
    );
    expect(await queryFixtures(COLLECTION_SLUGS)).toEqual(
      expect.arrayContaining(['letter-sets', 'envelopes', 'return-labels', 'stickers'])
    );
  });

  it('finds a collection by its slug', async () => {
    const c = await queryFixtures(COLLECTION_BY_SLUG, { slug: 'stickers' });
    expect(c).toMatchObject({ label: 'Stickers', theme: 'blue' });
  });
});