/**
 * Turns the site settings from Sanity into what the header and footer draw.
 *
 * This does the tidying that GROQ can't: it drops links whose page was deleted,
 * refuses unsafe URLs, builds the footer's "Collections" column from the header
 * menu, and fills in sensible defaults when nothing has been published yet.
 */

const DEFAULT_SITE_NAME = 'Brittney Lauren Stationery';
const DEFAULT_COPYRIGHT_HOLDER = 'Brittney Lauren';

/** Site pages ("/faq") and https, mailto and tel links only. */
export function isSafeHref(href) {
  if (typeof href !== 'string') return false;
  if (href.startsWith('/') && !href.startsWith('//')) return true;
  return /^(https:\/\/|mailto:|tel:)/i.test(href);
}

function isLink(item) {
  return Boolean(item && item.label && isSafeHref(item.href));
}

/**
 * @param {object | null} settings  result of the SITE_SETTINGS query
 */
export function buildChrome(settings) {
  const s = settings ?? {};

  // Links to collections that were deleted come back as null, and
  // collections without a URL have no href: leave both out.
  const nav = (s.nav ?? [])
    .filter(isLink)
    .map(({ label, href, theme }) => ({ label, href, theme: theme ?? 'green' }));

  const columns = (s.columns ?? [])
    .map((column) => {
      const items = [];

      if (column?.includeNavCollections) {
        for (const { label, href } of nav) items.push({ kind: 'link', label, href, external: false });
      }

      for (const item of column?.items ?? []) {
        if (item?.kind === 'text' && item.text?.trim()) {
          items.push({ kind: 'text', text: item.text.trim() });
        } else if (item?.kind === 'link' && isLink(item)) {
          items.push({
            kind: 'link',
            label: item.label,
            href: item.href,
            external: Boolean(item.external)
          });
        }
      }

      return { title: column?.title, items };
    })
    // A column with no heading or nothing in it would be an empty gap.
    .filter((column) => column.title && column.items.length > 0);

  const finePrint = s.finePrint ?? {};

  return {
    siteName: s.siteName || DEFAULT_SITE_NAME,
    instagramUrl: /^https:\/\//i.test(s.instagramUrl ?? '') ? s.instagramUrl : null,
    header: {
      nav,
      accountUrl: /^https:\/\//i.test(s.accountUrl ?? '') ? s.accountUrl : null
    },
    footer: { columns },
    finePrint: {
      copyrightHolder: finePrint.copyrightHolder || DEFAULT_COPYRIGHT_HOLDER,
      paymentMethods: finePrint.paymentMethods ?? [],
      poweredBy: (finePrint.poweredBy ?? []).filter(
        (item) => item?.name && (!item.url || /^https:\/\//i.test(item.url))
      )
    }
  };
}