import { blockContent } from './blockContent.js';
import { collection } from './collection.js';
import { footerText } from './footerText.js';
import { homePage } from './homePage.js';
import { navLink } from './navLink.js';
import { page } from './page.js';
import { siteSettings } from './siteSettings.js';

export const schemaTypes = [
  // documents
  siteSettings,
  homePage,
  collection,
  page,
  // building blocks
  blockContent,
  navLink,
  footerText
];
