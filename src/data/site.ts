import { portfolio } from './portfolio';

/**
 * Page title, search-engine description and link-preview (Open Graph / Twitter) tags.
 * vite.config.ts writes these into index.html at build time, so they never need editing there.
 */
export const site = {
  /** Public address of the site, with a trailing slash. */
  url: 'https://b1nturi.github.io/portfolio/',
  title: `${portfolio.name} — ${portfolio.role} | ${portfolio.location}`,
  description: `Portfolio of ${portfolio.name} (${portfolio.username}), a ${portfolio.role} in ${portfolio.location}, open to on-site, hybrid, and remote opportunities.`,
  /** Shorter description used when the link is shared on social media. */
  shareDescription: `${portfolio.role} in ${portfolio.location}, building practical web, mobile, and backend software. Open to on-site, hybrid, and remote roles.`,
  keywords: [portfolio.name, portfolio.username, portfolio.role, 'Dhaka', 'Bangladesh', 'TypeScript', 'React', 'Node.js', 'portfolio'],
  /** Image shown in link previews. A 1200×630 image works best. */
  image: 'https://avatars.githubusercontent.com/u/114001916?v=4',
  /** Two-letter country code for search engines. */
  country: 'BD',
  /** Browser UI colour on mobile. */
  themeColor: '#0B0F19',
  /** Topics listed for search engines in the structured data. */
  knowsAbout: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'Express', 'SQL', 'Java', 'Python', 'Software Engineering'],
};
