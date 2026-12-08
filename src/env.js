/**
 * Environment variables the server reads. SvelteKit 3 needs them declared here;
 * import them in server code from '$app/env/private'.
 *
 * All of these are optional at startup, so the site builds and runs without
 * any secrets (the signup endpoint handles a missing key itself and answers
 * with a friendly error). Set real values in Vercel → Project → Settings →
 * Environment Variables, and locally in .env (see .env.example).
 */

import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  MAILERLITE_API_KEY: {
    description: 'Bearer token from MailerLite → Integrations → API',
    schema: (value) => value || undefined
  },

  MAILERLITE_GROUP_ID_LANDING_PAGE: {
    description: 'Optional MailerLite group to tag landing-page subscribers with',
    schema: (value) => value || undefined
  },

  DEV_SUBSCRIBE_RESULT: {
    description: "Dev/test only: 'success' or 'fail' skips MailerLite. Ignored on Vercel production",
    schema: (value) => {
      if (!value) return undefined;
      if (value !== 'success' && value !== 'fail') {
        throw new Error("DEV_SUBSCRIBE_RESULT must be 'success' or 'fail'");
      }
      return value;
    }
  },

  SANITY_PROJECT_ID: {
    description: 'Sanity project ID. Find it at sanity.io/manage',
    schema: (value) => value || undefined
  },

  SANITY_DATASET: {
    description: "Sanity dataset name. Defaults to 'production'",
    schema: (value) => value || undefined
  },

  SANITY_USE_FIXTURES: {
    description: "Tests and offline work only: 'true' uses sample content instead of Sanity. Refused on Vercel production",
    schema: (value) => {
      if (!value) return undefined;
      if (value !== 'true' && value !== 'false') {
        throw new Error("SANITY_USE_FIXTURES must be 'true' or 'false'");
      }
      return value;
    }
  },

  // Set automatically by Vercel ('production' | 'preview' | 'development').
  VERCEL_ENV: {
    description: 'Set by Vercel. Used to ignore the dev stub in production',
    schema: (value) => value || undefined
  }
});
