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
  navCvLabel: 'CV',

  hero: {
    badge: 'Open to opportunities',
    /** The headline is shown as `lead` followed by `accent`, which is drawn in the accent colour. */
    headline: {
      lead: 'Building useful software,',
      accent: 'end to end.',
    },
    actions: {
      projects: 'Explore projects',
      cv: 'Download CV',
    },
    panel: {
      fileName: 'profile.ts',
      status: 'Available',
      identityLabel: 'identity',
      nameLabel: 'name',
      roleLabel: 'role',
      locationLabel: 'location',
      focusLabel: 'focus',
      localTimeLabel: 'Dhaka local time',
    },
  },

  projects: {
    eyebrow: '// selected work',
    title: 'Projects with a purpose.',
    intro: 'A curated selection of software projects, with the problem, approach, and implementation details upfront.',
    allCategory: 'All',
    sourceLabel: 'View source',
    liveLabel: 'Live demo',
    problemLabel: 'Problem',
    solutionLabel: 'Approach',
    updatedLabel: 'Updated',
    dateUnavailable: 'Date unavailable',
  },

  about: {
    eyebrow: '// profile',
    title: 'A little about how I work.',
    sphereLabel: 'Stack in orbit',
    githubLabel: 'GitHub snapshot · curated repos',
    stackLabel: 'Tools I use',
    featuredProjectsLabel: 'Featured projects',
    primaryLanguagesLabel: 'Primary languages',
    githubAction: 'Explore GitHub',
    aboutLabel: 'A bit about me',
  },

  experience: {
    eyebrow: '// experience',
    title: 'Building through projects.',
    highlightsLabel: 'Selected contributions',
  },

  education: {
    eyebrow: '// education',
    title: 'Learning the fundamentals.',
    courseworkLabel: 'Coursework',
  },

  contact: {
    eyebrow: '// contact',
    title: 'Let’s build something that matters.',
    intro: 'Open to Software Engineer opportunities, on-site, hybrid, or remote. Reach out directly by email or connect with me online.',
    emailLabel: 'Email',
    sendEmailAction: 'Send an email',
    copyEmailAction: 'Copy email',
    copiedLabel: 'Copied',
    copyFailure: 'Clipboard access failed. Select and copy the email address above.',
    linkedinCaption: 'Connect on',
    githubCaption: 'Explore code on',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
  },

  footer: {
    backToTop: 'Back to top',
  },
};
