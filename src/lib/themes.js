/**
 * The four card themes the landing page cycles through.
 * Each theme changes: card background, accent colour (input borders, button,
 * focus ring), text colour, stamp letter colour, tagline and illustration.
 */

import leaf from '#lib/assets/images/leaf2.svg';
import foxgirl from '#lib/assets/images/foxgirl.svg';
import plane from '#lib/assets/images/big_plane.svg';
import mermaid from '#lib/assets/images/mermaidv2.svg';

export const THEMES = [
  {
    name: 'green',
    cardBg: '#E1EFD4',
    accent: '#6F7D5F',
    accentText: '#4D5742',
    stampLetterColor: '#E1EFD4',
    tagline: 'Stationery is an art',
    illustration: leaf,
    illustrationAlt: '',
    illustrationPosition: 'start'
  },
  {
    name: 'warm',
    cardBg: '#F5F5F5',
    accent: '#C28262',
    accentText: '#8B5A3C',
    stampLetterColor: '#FCEBE3',
    tagline: 'For handwriting enthusiasts',
    illustration: foxgirl,
    illustrationAlt: '',
    illustrationPosition: 'end'
  },
  {
    name: 'pink',
    cardBg: '#FDD6D8',
    accent: '#DF4A95',
    accentText: '#B02070',
    stampLetterColor: '#FDD6D8',
    tagline: 'Stationery is a human touch',
    illustration: plane,
    illustrationAlt: '',
    illustrationPosition: 'end'
  },
  {
    name: 'blue',
    cardBg: '#E9EEF3',
    accent: '#5085B6',
    accentText: '#2D5A8A',
    stampLetterColor: '#35498E',
    tagline: 'For those who share love',
    illustration: mermaid,
    illustrationAlt: '',
    illustrationPosition: 'end'
  }
];

export const CYCLE_DURATION = 5000; // ms between theme changes
export const FADE_DURATION = 0.4; // seconds for the GSAP crossfade
