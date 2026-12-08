import { describe, it, expect } from 'vitest';
import { THEMES } from './themes.js';

describe('THEMES', () => {
  it('has more than one theme, each with a unique name', () => {
    expect(THEMES.length).toBeGreaterThan(1);
    expect(new Set(THEMES.map((t) => t.name)).size).toBe(THEMES.length);
  });

  it('gives every theme everything the page needs', () => {
    for (const theme of THEMES) {
      expect(theme.cardBg).toMatch(/^#[0-9A-F]{6}$/i);
      expect(theme.accent).toMatch(/^#[0-9A-F]{6}$/i);
      expect(theme.accentText).toMatch(/^#[0-9A-F]{6}$/i);
      expect(theme.stampLetterColor).toMatch(/^#[0-9A-F]{6}$/i);
      expect(theme.tagline).toBeTruthy();
      expect(theme.illustration).toBeTruthy();
      expect(['start', 'end']).toContain(theme.illustrationPosition);
    }
  });
});
