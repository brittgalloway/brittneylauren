import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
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
    // The endpoint skips MailerLite when this is set (see api/subscribe).
    env: { DEV_SUBSCRIBE_RESULT: 'success' }
  }
});