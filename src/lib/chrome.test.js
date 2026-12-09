import { describe, it, expect } from 'vitest';
import { buildChrome, isSafeHref } from './chrome.js';

const nav = [
  { label: 'Letter sets', href: '/collections/letter-sets', theme: 'green' },
  { label: 'Envelopes', href: '/collections/envelopes', theme: 'warm' }
];

describe('buildChrome', () => {
  it('falls back to defaults when nothing is published', () => {
    const chrome = buildChrome(null);
    expect(chrome.siteName).toBe('Brittney Lauren Stationery');
    expect(chrome.header).toEqual({ nav: [], accountUrl: null });
    expect(chrome.footer.columns).toEqual([]);
    expect(chrome.finePrint.copyrightHolder).toBe('Brittney Lauren');
  });

  it('puts the menu collections at the start of a column that asks for them', () => {
    const chrome = buildChrome({
      nav,
      columns: [
        {
          title: 'Collections',
          includeNavCollections: true,
          items: [{ kind: 'link', label: 'Wholesale', href: '/wholesale', external: false }]
        }
      ]
    });
    expect(chrome.footer.columns[0].items.map((i) => i.label)).toEqual(['Letter sets', 'Envelopes', 'Wholesale']);
  });

  it('drops links to deleted pages and collections', () => {
    const chrome = buildChrome({
      nav: [null, { label: 'Stickers', href: null }, ...nav],
      columns: [
        {
          title: 'Policies',
          items: [
            { kind: 'link', label: 'Shipping', href: '/shipping' },
            { kind: 'link', label: null, href: null },
            null
          ]
        }
      ]
    });
    expect(chrome.header.nav).toHaveLength(2);
    expect(chrome.footer.columns[0].items).toHaveLength(1);
  });

  it('leaves out empty columns and blank text lines', () => {
    const chrome = buildChrome({
      columns: [
        { title: 'Empty', items: [] },
        { title: null, items: [{ kind: 'text', text: 'Hi' }] },
        { title: 'Contact us', items: [{ kind: 'text', text: '   ' }, { kind: 'text', text: ' Mon to Fri ' }] }
      ]
    });
    expect(chrome.footer.columns).toEqual([
      { title: 'Contact us', items: [{ kind: 'text', text: 'Mon to Fri' }] }
    ]);
  });

  it('only accepts an https account link', () => {
    expect(buildChrome({ accountUrl: 'https://billing.stripe.com/x' }).header.accountUrl).toBe('https://billing.stripe.com/x');
    expect(buildChrome({ accountUrl: 'http://example.com' }).header.accountUrl).toBeNull();
    expect(buildChrome({ accountUrl: 'javascript:alert(1)' }).header.accountUrl).toBeNull();
  });

  it('keeps the Instagram link only when it is https', () => {
    expect(buildChrome({ instagramUrl: 'https://www.instagram.com/x' }).instagramUrl).toBe('https://www.instagram.com/x');
    expect(buildChrome({ instagramUrl: 'javascript:alert(1)' }).instagramUrl).toBeNull();
    expect(buildChrome({}).instagramUrl).toBeNull();
  });

  it('drops powered-by entries without a name or with an unsafe link', () => {
    const { finePrint } = buildChrome({
      finePrint: {
        poweredBy: [
          { name: 'Stripe', url: 'https://stripe.com' },
          { name: 'Plain' },
          { name: 'Bad', url: 'javascript:alert(1)' },
          { url: 'https://nameless.example' }
        ]
      }
    });
    expect(finePrint.poweredBy.map((p) => p.name)).toEqual(['Stripe', 'Plain']);
  });
});

describe('isSafeHref', () => {
  it('allows site paths, https, mailto and tel', () => {
    for (const ok of ['/faq', '/', 'https://a.example', 'mailto:a@b.co', 'tel:+15551234567']) {
      expect(isSafeHref(ok)).toBe(true);
    }
  });
  it('refuses everything else', () => {
    for (const bad of ['//evil.example', 'http://a.example', 'javascript:alert(1)', 'data:text/html,x', '', null, undefined, 5]) {
      expect(isSafeHref(bad)).toBe(false);
    }
  });
});