import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vitest/config';

// Only Vercel's own build (it sets VERCEL=1) needs the real adapter. It creates
// symlinks, which Windows blocks unless Developer Mode is on, and local runs and
// CI don't need its output. They use this no-op adapter instead, which still
// lets `vite build` and `vite preview` work for the tests.
const localAdapter = { name: 'local-noop', adapt() {} };

export default defineConfig({
  plugins: [
    // SvelteKit 3 is configured here (there is no svelte.config.js).
    sveltekit({
      adapter: process.env.VERCEL ? adapter() : localAdapter,
      prerender: {
        handleUnseenRoutes: 'ignore',
      }
    })
  ],
  test: {
    // Unit tests live next to the code. Playwright specs stay in /tests.
    include: ['src/**/*.{test,spec}.{js,ts}']
  }
});
