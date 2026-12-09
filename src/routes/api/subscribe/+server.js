/**
 * POST /api/subscribe
 *
 * Adds a signup to MailerLite. Validation is shared with the form
 * (#lib/validation.js) so the browser and the server agree.
 *
 * Environment variables (declared in src/env.js; set in Vercel → Project →
 * Settings → Environment Variables, never committed to git):
 *   MAILERLITE_API_KEY                — Bearer token from MailerLite →
 *                                       Integrations → API
 *   MAILERLITE_GROUP_ID_LANDING_PAGE  — optional group to tag subscribers
 *   DEV_SUBSCRIBE_RESULT              — dev/test only: 'success' or 'fail'
 *                                       skips MailerLite entirely
 */

import { json } from '@sveltejs/kit';
import {
  MAILERLITE_API_KEY,
  MAILERLITE_GROUP_ID_LANDING_PAGE,
  DEV_SUBSCRIBE_RESULT,
  VERCEL_ENV
} from '$app/env/private';
import { validateName, validateEmail } from '#lib/validation.js';

// Everything else is prerendered; this endpoint must run on request.
export const prerender = false;

const MAILERLITE_URL = 'https://connect.mailerlite.com/api/subscribers';
const UNAVAILABLE = 'Signup is temporarily unavailable. Please try again later.';

export async function POST({ request }) {
  const body = await request.json().catch(() => null);
  const { name, email } = body ?? {};

  // The name is optional (the home page asks for an email only), but when one
  // is sent it has to be a real one.
  const hasName = typeof name === 'string' && name.trim() !== '';
  if (name !== undefined && name !== null && (typeof name !== 'string' || validateName(name))) {
    return json({ error: 'A valid name is required.' }, { status: 400 });
  }
  if (typeof email !== 'string' || validateEmail(email)) {
    return json({ error: 'A valid email is required.' }, { status: 400 });
  }

  // Dev/test stub. It is ignored on Vercel production, so a stray
  // DEV_SUBSCRIBE_RESULT there can never swallow real signups. It runs before
  // the API-key check, so tests don't need a MailerLite key at all.
  if (VERCEL_ENV !== 'production') {
    if (DEV_SUBSCRIBE_RESULT === 'success') return json({ success: true });
    if (DEV_SUBSCRIBE_RESULT === 'fail') return json({ error: UNAVAILABLE }, { status: 500 });
  }

  const apiKey = MAILERLITE_API_KEY;
  if (!apiKey) {
    console.error('MAILERLITE_API_KEY is not set.');
    return json({ error: UNAVAILABLE }, { status: 500 });
  }

  const payload = {
    email: email.trim(),
    ...(hasName ? { fields: { name: name.trim() } } : {})
  };
  if (MAILERLITE_GROUP_ID_LANDING_PAGE) {
    payload.groups = [MAILERLITE_GROUP_ID_LANDING_PAGE];
  }

  try {
    const mlResponse = await fetch(MAILERLITE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    if (mlResponse.ok) {
      return json({ success: true });
    }

    const mlBody = await mlResponse.json().catch(() => null);
    console.error('MailerLite error:', mlResponse.status, mlBody);

    if (mlResponse.status === 422) {
      return json(
        { error: 'That email address could not be added. Please check it and try again.' },
        { status: 400 }
      );
    }

    return json({ error: UNAVAILABLE }, { status: 502 });
  } catch (err) {
    console.error('Network error contacting MailerLite:', err);
    return json({ error: UNAVAILABLE }, { status: 502 });
  }
}