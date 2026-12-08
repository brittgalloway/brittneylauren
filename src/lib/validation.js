/**
 * Validation shared by the signup form (browser) and /api/subscribe (server),
 * so the two can never drift apart.
 *
 * Each validator returns an error message, or '' when the value is fine.
 */

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** A name must contain at least one letter in any language. */
export function validateName(value) {
  const name = String(value ?? '').trim();
  if (!name) return 'Please enter your name.';
  if (!/\p{L}/u.test(name)) return 'Please enter a valid name.';
  return '';
}

export function validateEmail(value) {
  const email = String(value ?? '').trim();
  if (!email) return 'Please enter your email address.';
  if (!EMAIL_PATTERN.test(email)) return 'Enter a valid email address.';
  return '';
}
