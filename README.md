# Brittney Lauren Stationery

The website for Brittney Lauren Stationery. Right now the home page is the "coming soon" signup: visitors enter their name and email, the envelope card animates into a mailbox, and a success message appears. The shop (catalog, products, checkout) will be built on top of this.

## Stack

| Layer | Choice |
|---|---|
| Framework | [SvelteKit](https://svelte.dev/docs/kit) (Svelte 5), prerendered |
| Animation | [GSAP](https://gsap.com), bundled (no CDN) |
| Serverless API | SvelteKit endpoints, deployed as Vercel Functions |
| Email/Newsletter | MailerLite |
| Unit tests | Vitest |
| End-to-end tests | Playwright + axe-core |
| Hosting | Vercel (`@sveltejs/adapter-vercel`) |

Planned: Sanity (content and products), Stripe (checkout), shipping charged by weight.

## Project structure

```
src/
├── app.html                      HTML shell
├── env.js                        declares the environment variables the server reads
├── lib/
│   ├── components/
│   │   ├── SubscribeForm.svelte  the signup form (validation, submit states)
│   │   └── svg/                  mailbox, logo and stamp as components
│   ├── animations/
│   │   └── mailAnimation.js      GSAP envelope-into-mailbox timeline
│   ├── assets/                   fonts and illustrations
│   ├── styles/                   reset.css, global.css, signup.css
│   ├── themes.js                 the four card themes
│   └── validation.js             name/email rules, shared by form and API
└── routes/
    ├── +layout.js                prerender everything
    ├── +layout.svelte            global CSS and footer
    ├── +page.svelte              the coming-soon page
    └── api/subscribe/+server.js  POST endpoint, proxies to MailerLite
tests/                            Playwright specs
scripts/extract-svgs.mjs          one-time migration helper (can be deleted)
vite.config.js                    Vite, SvelteKit and Vitest config
```

### SvelteKit 3 notes

This project uses SvelteKit 3, which differs from most tutorials:

- There is no `svelte.config.js`. SvelteKit is configured in `vite.config.js`, inside `sveltekit({ ... })`.
- `$lib` is now `#lib` (declared under `imports` in `package.json`), for example `import { THEMES } from '#lib/themes.js'`.
- Server environment variables must be declared in `src/env.js` and imported from `$app/env/private`. A variable that isn't declared there is not available to the server, and a build can silently drop the code that uses it.

## Local development

**Prerequisites:** Node.js 22+

```bash
npm install
npx playwright install chromium
cp .env.example .env
npm run dev
```

The site is at `http://localhost:5173/`.

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `MAILERLITE_API_KEY` | Yes (production) | Bearer token from MailerLite → Integrations → API |
| `MAILERLITE_GROUP_ID_LANDING_PAGE` | No | Group ID to tag subscribers. Found under Subscribers → Groups |
| `DEV_SUBSCRIBE_RESULT` | Dev only | `success` or `fail` skips MailerLite. Ignored on Vercel production |

All of these are declared in `src/env.js`. In production, set these in Vercel → Project → Settings → Environment Variables. Never commit real values to git.

## Content (Sanity)

Header links, footer columns, the fine print and the home page come from Sanity. Pages and collections are documents; the header and footer point at them, so renaming or removing one updates every link.

1. Create a project at sanity.io/manage and note the project ID.
2. Set `SANITY_PROJECT_ID` and `SANITY_DATASET` in `.env` and in Vercel.
3. The editor lives at `/admin` on the site (brittneylauren.com/admin). Vercel builds it with the site using the same `SANITY_PROJECT_ID` and `SANITY_DATASET`, so there's nothing to deploy separately.
   - Locally: `cd admin && npm install` once, then `npm run admin` from the project root (it reads `SANITY_PROJECT_ID` from the root `.env`; there is no `admin/.env` to fill in) and open http://localhost:3333/admin.
   - In Sanity → API → CORS origins, add your site's address (and http://localhost:3333) with credentials allowed, so you can sign in.
4. Optional starter content: `node scripts/make-seed.mjs`, then `cd admin && npx sanity dataset import seed/starter-content.ndjson production`.
5. Sanity → API → Webhooks → add a webhook to a Vercel Deploy Hook so each publish rebuilds the site.

Tests and offline work use sample content (`SANITY_USE_FIXTURES=true`, see `src/lib/server/fixtures.js`).

## Tests

```bash
npm run test:unit    # Vitest: validation and theme data
npm test             # Playwright: builds the site, starts it on :3000, runs all specs
npm run test:ui      # Playwright UI (good for debugging)
npm run test:a11y    # accessibility only
npm run test:api     # API endpoint only
```

Playwright tests run against the production build, not the dev server. `npm test` builds and starts it for you, with `DEV_SUBSCRIBE_RESULT=success` so the API tests never reach MailerLite.

## Themes

The page cycles through four themes every 5 seconds. Each theme changes the card background, accent colour, stamp letters, tagline and illustration.

| Theme | Tagline | Illustration |
|---|---|---|
| Green (default) | Stationery is an art | Leaf |
| Warm | For handwriting enthusiasts | Fox girl |
| Pink | Stationery is a human touch | Paper plane |
| Blue | For those who share love | Bubbles |

To add or change a theme, edit the `THEMES` array in `src/lib/themes.js`.

## Animation

On successful submission:

1. The theme cycle stops
2. The envelope card tilts back and rises (~55vh)
3. It swoops toward the mailbox slot with a bounce
4. A `clip-path: inset()` on the stationary `#envelope-wrapper` masks the envelope as it enters the slot, so it appears to slide inside
5. The success message fades in over the mailbox

Users with `prefers-reduced-motion` enabled skip straight to a crossfade. The timeline lives in `src/lib/animations/mailAnimation.js`.

## Security

- User input is rendered through Svelte, which escapes text by default
- Input length is capped in the HTML (`maxlength="200"` for name, `maxlength="250"` for email)
- The API re-validates both fields with the same rules as the form before forwarding to MailerLite
- `vercel.json` sets `X-Content-Type-Options` and `X-Frame-Options`. A Content-Security-Policy has not been added yet

## CI/CD

GitHub Actions runs Vitest and then the Playwright suite on every push and pull request. No secrets are needed: the dev stub keeps MailerLite out of the picture.

## Deployment

Vercel builds and deploys automatically on push to `main`. Set the build command to `npm run build` (the SvelteKit default) and add the environment variables above in the Vercel project.
