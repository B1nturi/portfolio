/**
 * Facts about you: identity, links, stack, experience and education.
 * Page text (headings, nav, hero headline) lives in content.ts; projects in projects.ts; search/link-preview tags in site.ts.
 */

export interface PortfolioProfile {
  name: string;
  username: string;
  /** Short name shown as the logo in the navbar. */
  logo: string;
  /** Large name shown in the footer. */
  signature: string;
  role: string;
  location: string;
  timezone: string;
  availability: string[];
  email: string;
  /** Path to your CV in public/ (e.g. 'resume.pdf') or an external URL. Leave empty to hide CV buttons. */
  cvUrl?: string;
  bio: string;
  about: string;
  links: {
    github: string;
    linkedin: string;
  };
  stack: {
    label: string;
    technologies: string[];
  }[];
  experience: {
    title: string;
    organization: string;
    location: string;
    period: string;
    highlights: string[];
    technologies: string[];
  }[];
  education: {
    qualification: string;
    institution: string;
    location: string;
    period: string;
    summary: string;
    coursework: string[];
  }[];
}

export const portfolio: PortfolioProfile = {
  name: 'Jubayer Alam Likhon',
  username: 'B1nturi',
  logo: 'JUBAYER',
  signature: 'LIKHON',
  role: 'Software Engineer',
  location: 'Dhaka, Bangladesh',
  timezone: 'Asia/Dhaka',
  availability: ['On-site', 'Hybrid', 'Remote'],
  email: 'likhon.929@gmail.com',
  // Add public/resume.pdf and set this to 'resume.pdf' (or an external URL) to show the Download CV button.
  cvUrl: '',
  bio: 'I build dependable software across web, mobile, and backend systems, with a focus on practical solutions and thoughtful engineering.',
  about:
    'Software Engineer and Computer Science student at BRAC University. I enjoy taking a problem from its first requirements through implementation, data modeling, and deployment. My project work spans full-stack applications, Android, and software systems.',
  links: {
    github: 'https://github.com/B1nturi',
    linkedin: 'https://www.linkedin.com/in/jubayerlikhon/',
  },
  stack: [
    {
      label: 'Core Stack',
      technologies: ['TypeScript', 'JavaScript', 'React', 'Node.js', 'Express', 'SQL'],
    },
    {
      label: 'Familiar With',
      technologies: ['Java', 'Python', 'C#', 'Dart / Flutter', 'MongoDB', 'Android'],
    },
    {
      label: 'Tools & Workflow',
      technologies: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'REST APIs', 'Agile'],
    },
  ],
  experience: [
    {
      title: 'Independent Software Developer',
      organization: 'Personal Projects & Open Source',
      location: 'Bangladesh',
      period: '2022 — 2025',
      highlights: [
        'Built and maintained full-stack applications using TypeScript, Node.js, Express, and relational and document databases.',
        'Developed Android applications in Java and explored applied AI through university projects.',
        'Worked across implementation, version control, testing, and deployment in independent project teams.',
      ],
      technologies: ['TypeScript', 'Node.js', 'Java', 'Python', 'SQL'],
    },{
      title: 'Software Developer',
      organization: 'Mutual Apps',
      location: 'Dhaka, Bangladesh',
      period: '2025 — Present',
      highlights: [
        'Built and maintained full-stack applications using TypeScript, DotNet, Angular, and relational and document databases.',
        'Developed Android applications in Java and explored applied AI through university projects.',
        'Worked across implementation, version control, testing, and deployment in independent project teams.',
      ],
      technologies: ['TypeScript', 'Angular', 'DotNet', 'SQL'],
    }
  ],
  education: [
    {
      qualification: 'BSc in Computer Science & Engineering',
      institution: 'East West University',
      location: 'Dhaka, Bangladesh',
      period: '2021 — 2025',
      summary:
        'Coursework and project work in algorithms, databases, artificial intelligence, software engineering, operating systems, and computer networks.',
      coursework: ['Data Structures & Algorithms', 'Database Systems', 'Artificial Intelligence', 'Software Engineering'],
    },
    {
      qualification: 'MSc in Computer Science & Engineering',
      institution: 'East West University',
      location: 'Dhaka, Bangladesh',
      period: '2026 — Present',
      summary:
        'Coursework and project work in artificial intelligence, machine learning, and data science.',
      coursework: ['Machine Learning', 'Data Science', 'Artificial Intelligence'],
    }
  ],
};
