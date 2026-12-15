/**
 * Projects shown on the site, in display order.
 *
 * `repo` must match the GitHub repository name under your account. At build time,
 * scripts/sync-github.mjs reads the `repo` values from this file and saves each repo's
 * language, topics, URL and last-updated date to generated-projects.json.
 * Keep each `repo: '...'` on one line so the script can find it.
 */

export interface ProjectContent {
  repo: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  highlights: string[];
  technologies: string[];
  /** Optional live deployment URL shown alongside the GitHub source link. */
  liveUrl?: string;
  /** Optional preview image path in public/ (e.g. 'projects/finlog.png') or an external URL. */
  image?: string;
}

export const projects: ProjectContent[] = [
  {
    repo: 'Finlog_Web',
    title: 'Finlog — Personal Finance Platform',
    category: 'Full-stack',
    problem: 'Personal finance tools need to make recurring obligations, transactions, and account data manageable in one place.',
    solution: 'A full-stack finance platform rebuilt as a TypeScript monorepo with a React client and modular Express API.',
    highlights: [
      'React and TypeScript client',
      'Express API organized by feature modules',
      'Prisma data model and migrations',
      'Docker-based deployment setup',
    ],
    technologies: ['React', 'TypeScript', 'Express', 'Prisma', 'MySQL', 'Docker'],
  },
  {
    repo: 'market-monitoring-system',
    title: 'Market Monitoring System',
    category: 'Full-stack',
    problem: 'Multi-stage supply chains make it difficult to trace product provenance, audit price changes, and respond to consumer complaints.',
    solution: 'A role-based monitoring platform that combines blockchain-backed records with a web workflow for companies, regulators, and consumers.',
    highlights: ['Ethereum smart-contract ledger', 'SHA-256 linked audit records', 'price anomaly monitoring', 'role-based workflows'],
    technologies: ['JavaScript', 'EJS', 'MongoDB', 'Ethereum', 'Solidity'],
  },
  {
    repo: 'Study_Chill',
    title: 'Study Chill',
    category: 'Mobile',
    problem: 'Students need a simple way to structure focused study sessions and restorative breaks.',
    solution: 'An Android application that brings study-session productivity tools and relaxation features into one customizable experience.',
    highlights: ['Native Android application', 'study and break session workflows', 'customizable experience'],
    technologies: ['Java', 'Android'],
  },
  {
    repo: 'ShopManagementAPI',
    title: 'Shop Management API',
    category: 'Backend',
    problem: 'Shop-management workflows need a backend interface to support structured application data and operations.',
    solution: 'A C# API project focused on the service layer for a shop-management application.',
    highlights: ['C# backend project', 'API-oriented architecture', 'shop-management domain'],
    technologies: ['C#', '.NET'],
  },
  {
    repo: 'CV',
    title: 'Online CV',
    category: 'Web',
    problem: 'A CV is easier to share when it can be opened in a browser and downloaded directly.',
    solution: 'A lightweight static CV viewer with an embedded PDF preview and a one-click download.',
    highlights: ['Static web experience', 'embedded PDF preview', 'direct download action'],
    technologies: ['HTML', 'CSS'],
  },
];
