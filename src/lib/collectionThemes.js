/**
 * Colours for each collection's "Colour theme" (set in the Studio). They are
 * the same four palettes the sign-up card cycles through.
 */
import { THEMES } from '#lib/themes.js';

export const COLLECTION_THEMES = Object.fromEntries(
  THEMES.map((theme) => [
    theme.name,
    { background: theme.cardBg, accent: theme.accent, text: theme.accentText }
  ])
);

export function themeFor(name) {
  return COLLECTION_THEMES[name] ?? COLLECTION_THEMES.green;
}
