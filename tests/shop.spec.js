import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { waitForHydration } from './helpers.js';

// These run against the sample content in src/lib/server/fixtures.js
// (playwright.config.js sets SANITY_USE_FIXTURES), not against Sanity.

const COLLECTIONS = ['Letter sets', 'Envelopes', 'Return labels', 'Stickers'];

test.describe('header', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);
  });

  test('lists the menu collections and the account link', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Main' });
    for (const name of COLLECTIONS) {
      await expect(nav.getByRole('link', { name })).toBeVisible();
    }
    await expect(nav.getByRole('link', { name: 'Letter sets' })).toHaveAttribute('href', '/collections/letter-sets');

    const account = nav.getByRole('link', { name: 'Account' });
    await expect(account).toHaveAttribute('href', /^https:\/\//);
    // Account comes last.
    await expect(nav.getByRole('link').last()).toHaveText('Account');
  });

  test('the logo links home', async ({ page }) => {
    await expect(page.getByRole('link', { name: /home/i }).first()).toHaveAttribute('href', '/');
  });

  test('marks the current collection', async ({ page }) => {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Envelopes' }).click();
    await expect(page).toHaveURL('/collections/envelopes');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Envelopes');
    await expect(
      page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Envelopes' })
    ).toHaveAttribute('aria-current', 'page');
    await expect(
      page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Stickers' })
    ).not.toHaveAttribute('aria-current', 'page');
  });
});

test.describe('header on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('the menu opens, closes and answers the Escape key', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);

    const button = page.getByRole('button', { name: 'Menu' });
    const nav = page.getByRole('navigation', { name: 'Main' });

    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(nav).toBeHidden();

    await button.click();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
    await expect(nav.getByRole('link', { name: 'Stickers' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(nav).toBeHidden();
    await expect(page.getByRole('button', { name: 'Menu' })).toBeFocused();
  });

  test('closes after following a link', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);
    await page.getByRole('button', { name: 'Menu' }).click();
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Envelopes' }).click();
    await expect(page).toHaveURL('/collections/envelopes');
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test('the menu is always open, so nothing is out of reach', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Stickers' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Menu' })).toHaveCount(0);
  });
});

test.describe('footer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);
  });

  test('has the three columns, built from the content', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await expect(footer.getByRole('heading', { level: 2 })).toHaveText(['Contact us', 'Policies', 'Collections']);

    const contact = footer.getByRole('region', { name: 'Contact us' });
    await expect(contact.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/faq');
    await expect(contact.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    // Hours and the PO Box are plain text, not links.
    await expect(contact.getByText(/^Hours:/)).toBeVisible();
    await expect(contact.getByText(/^PO Box:/)).toBeVisible();

    const policies = footer.getByRole('region', { name: 'Policies' });
    await expect(policies.getByRole('link')).toHaveText(['Shipping', 'Returns', 'Payment', 'Accessibility']);
  });

  test('lists every menu collection, then Wholesale', async ({ page }) => {
    const collections = page.getByRole('contentinfo').getByRole('region', { name: 'Collections' });
    await expect(collections.getByRole('link')).toHaveText([...COLLECTIONS, 'Wholesale']);
    await expect(collections.getByRole('link', { name: 'Wholesale' })).toHaveAttribute('href', '/wholesale');
  });

  test('has the fine print: copyright, payment methods, powered by', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await expect(footer.getByText(`© ${new Date().getFullYear()} Brittney Lauren`)).toBeVisible();

    const payments = footer.getByRole('list').filter({ hasText: 'Visa' });
    await expect(payments.getByRole('listitem')).toHaveText([
      'Visa',
      'Mastercard',
      'American Express',
      'Discover',
      'Apple Pay',
      'Google Pay'
    ]);

    await expect(footer.getByText(/^Powered by/)).toHaveText('Powered by Stripe, Sanity and Vercel');
    await expect(footer.getByRole('link', { name: 'Stripe' })).toHaveAttribute('href', 'https://stripe.com');
  });

  test('a footer link opens its page', async ({ page }) => {
    await page.getByRole('contentinfo').getByRole('link', { name: 'Shipping' }).click();
    await expect(page).toHaveURL('/shipping');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Shipping');
    await expect(page).toHaveTitle('Shipping | Brittney Lauren Stationery');
  });
});

test.describe('home page', () => {
  test('shows the flap heading, the shop collections and the story', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);

    await expect(page).toHaveTitle('Brittney Lauren Stationery');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('for those that share love');

    // The hero is gone: no big headline, subheading or button above the envelope.
    await expect(page.getByRole('link', { name: 'Shop letter sets' })).toHaveCount(0);

    const shop = page.getByRole('region', { name: 'Shop', exact: true });
    await expect(shop.getByRole('link')).toHaveCount(4);
    await expect(shop.getByRole('link', { name: /^Stickers/ })).toHaveAttribute('href', '/collections/stickers');
    await expect(shop.getByRole('heading', { name: 'Made for handwriting' })).toBeAttached();
  });

  test('is a different page from the coming-soon page', async ({ page }) => {
    await page.goto('/coming-soon');
    await expect(page.locator('header.site-header')).toHaveCount(0);
    await expect(page.locator('#signup-form')).toBeVisible();
  });
});

test.describe('envelope', () => {
  const flapTransform = (page) =>
    page.evaluate(() => getComputedStyle(document.querySelector('.envelope-story .flap')).transform);
  const scrollToShare = (page, share) =>
    page.evaluate((f) => window.scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * f), share);

  test('starts closed, with the sign-up form on the front', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);

    expect(await flapTransform(page)).toBe('none');
    await expect(page.getByRole('heading', { level: 2, name: 'Join our mailing list' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible();
  });

  test('the flap opens and the paper rises as you scroll, and the form stays in view', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);

    await scrollToShare(page, 0.25);
    await expect.poll(() => flapTransform(page)).not.toBe('none');

    await scrollToShare(page, 0.6);
    const paper = page.locator('.envelope-story .paper');
    await expect.poll(async () => (await paper.boundingBox()).y).toBeLessThan(0);
    await expect(page.getByRole('button', { name: 'Join' })).toBeInViewport();
  });

  test('signs up with just an email', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);

    await page.getByRole('textbox', { name: 'Email' }).fill('someone@example.com');
    await page.getByRole('button', { name: 'Join' }).click();
    await expect(page.getByText('Thank you! You are on the list.')).toBeVisible();
  });

  test('asks for a valid email', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);

    await page.getByRole('textbox', { name: 'Email' }).fill('not-an-email');
    await page.getByRole('button', { name: 'Join' }).click();
    await expect(page.getByRole('alert').filter({ hasText: 'Enter a valid email address.' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeFocused();
  });

  test('links the Instagram icon from the settings', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://www.instagram.com/');
  });

  test.describe('with reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });

    test('shows plain sections instead of the envelope', async ({ page }) => {
      await page.goto('/');
      await waitForHydration(page);

      expect(await flapTransform(page)).toBe('none');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expect(page.getByRole('region', { name: 'Shop', exact: true })).toBeVisible();
      await expect(page.getByRole('heading', { level: 2, name: 'Join our mailing list' })).toBeVisible();
      // No pinning: the page is a normal height.
      const extra = await page.evaluate(() => document.documentElement.scrollHeight / innerHeight);
      expect(extra).toBeLessThan(4);
    });
  });
});

test.describe('text pages', () => {
  test('draw bold text, links, and lists, and refuse unsafe links', async ({ page }) => {
    await page.goto('/faq');
    await waitForHydration(page);

    const prose = page.locator('.prose');
    // The spaces around the bold link survive.
    await expect(prose.getByText('Questions?')).toHaveText('Questions? Email us any time.');
    const email = prose.getByRole('link', { name: 'Email us' });
    await expect(email).toHaveAttribute('href', 'mailto:hello@example.com');
    await expect(email.locator('strong')).toHaveText('Email us');

    // A javascript: link is shown as plain text.
    await expect(prose.getByText('Unsafe link')).toBeVisible();
    await expect(prose.getByRole('link', { name: 'Unsafe link' })).toHaveCount(0);

    await expect(prose.getByRole('listitem')).toHaveText(['First point', 'Second point']);
  });

  test('an address with no page answers 404', async ({ page }) => {
    // Every page is built ahead of time, so an unknown address gets the
    // platform's plain 404 rather than a page drawn with the site's header.
    const response = await page.goto('/no-such-page');
    expect(response?.status()).toBe(404);
  });
});

test.describe('accessibility', () => {
  for (const [name, path] of [
    ['home page', '/'],
    ['text page', '/faq'],
    ['collection page', '/collections/stickers']
  ]) {
    test(`${name} has no axe violations`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test('the opened envelope has no axe violations', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);
    await page.evaluate(() => window.scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * 0.6));
    await page.waitForTimeout(1200);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test.describe('home page with reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });
    test('has no axe violations', async ({ page }) => {
      await page.goto('/');
      await waitForHydration(page);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  });

  test('the open phone menu has no axe violations', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await waitForHydration(page);
    await page.getByRole('button', { name: 'Menu' }).click();
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test('the skip link jumps to the main content', async ({ page }) => {
    await page.goto('/');
    await waitForHydration(page);
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to main content' });
    await expect(skip).toBeFocused();
    await skip.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });
});