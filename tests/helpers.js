/**
 * The page is prerendered, so the form is visible before JavaScript has taken
 * over. Clicking too early would do a plain browser form submit. The root
 * layout sets this flag once the app is interactive, so tests wait for it.
 */
export async function waitForHydration(page) {
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === 'true');
}
