/**
 * Text that appears on the page: navigation, the hero headline, and each section's label, title and intro.
 * Facts about you (name, links, stack, experience, education) live in portfolio.ts.
 */

export const content = {
  nav: [
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    badge: 'Open to opportunities',
    /** The headline is shown as `lead` followed by `accent`, which is drawn in the accent colour. */
    headline: {
      lead: 'Building useful software,',
      accent: 'end to end.',
    },
  },

  projects: {
    eyebrow: '// selected work',
    title: 'Projects with a purpose.',
    intro: 'A curated selection of software projects, with the problem, approach, and implementation details upfront.',
  },

  about: {
    eyebrow: '// profile',
    title: 'A little about how I work.',
    sphereLabel: 'Stack in orbit',
    githubLabel: 'GitHub snapshot · curated repos',
  },

  experience: {
    eyebrow: '// experience',
    title: 'Building through projects.',
  },

  education: {
    eyebrow: '// education',
    title: 'Learning the fundamentals.',
  },

  contact: {
    eyebrow: '// contact',
    title: 'Let’s build something that matters.',
    intro: 'Open to Software Engineer opportunities, on-site, hybrid, or remote. Reach out directly by email or connect with me online.',
    cardTitle: 'Say hello',
  },
};
