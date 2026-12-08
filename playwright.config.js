import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Run tests in parallel — safe since these are all read-only or
  // isolated interactions against the preview server.
  fullyParallel: true,
  // Fail the build on CI if tests were accidentally left in .only mode.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',

  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry'
  },

  // Tests run against the production build (what Vercel will serve), not the
  // dev server. Plain `npm test` builds it and starts it on port 3000.
  webServer: {
    command: 'npm run build && npm run preview -- --port 3000 --strictPort',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      // The signup endpoint skips MailerLite when this is set (see api/subscribe).
      DEV_SUBSCRIBE_RESULT: 'success',
      // The shop pages use the sample content in src/lib/server/fixtures.js
      // instead of calling Sanity, so tests are fast and never need a network.
      SANITY_USE_FIXTURES: 'true'
    }
  }
});
