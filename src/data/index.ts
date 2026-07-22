import type { Experience, Education, SkillGroup } from '../types';

export const GITHUB_USERNAME = 'B1nturi';

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    icon: '⚡',
    skills: [
      { name: 'Python', level: 82, color: '#3776AB' },
      { name: 'Java', level: 78, color: '#ED8B00' },
      { name: 'C++', level: 75, color: '#00599C' },
      { name: 'C', level: 72, color: '#A8B9CC' },
      { name: 'C#', level: 65, color: '#239120' },
      { name: 'JavaScript', level: 80, color: '#F7DF1E' },
      { name: 'PHP', level: 70, color: '#777BB4' },
    ],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'HTML5', level: 88, color: '#E34F26' },
      { name: 'CSS3', level: 82, color: '#1572B6' },
      { name: 'React', level: 72, color: '#61DAFB' },
      { name: 'EJS', level: 68, color: '#A91E50' },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 75, color: '#6DA55F' },
      { name: 'Express.js', level: 72, color: '#404D59' },
      { name: 'Django', level: 70, color: '#092E20' },
      { name: '.NET', level: 60, color: '#512BD4' },
    ],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    skills: [
      { name: 'MySQL', level: 78, color: '#4479A1' },
      { name: 'MongoDB', level: 72, color: '#4EA94B' },
      { name: 'MS SQL Server', level: 65, color: '#CC2927' },
    ],
  },
  {
    category: 'Mobile & AI',
    icon: '📱',
    skills: [
      { name: 'Android Dev', level: 75, color: '#3DDC84' },
      { name: 'Machine Learning', level: 68, color: '#FF6F00' },
      { name: 'Jupyter Notebook', level: 70, color: '#F37626' },
    ],
  },
  {
    category: 'Tools & DevOps',
    icon: '🛠️',
    skills: [
      { name: 'Git', level: 82, color: '#F05032' },
      { name: 'GitHub Actions', level: 70, color: '#2088FF' },
      { name: 'Apache', level: 65, color: '#D42029' },
      { name: 'Linux / WSL', level: 72, color: '#FCC624' },
      { name: 'Docker', level: 60, color: '#2496ED' },
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: '1',
    title: 'Software Developer (Self-Directed)',
    company: 'Personal Projects & Open Source',
    location: 'Bangladesh',
    period: '2022 — Present',
    description: [
      'Built full-stack web applications using Node.js, Express, and MongoDB',
      'Developed Android mobile apps with Java including a feature-rich calculator app',
      'Explored machine learning concepts through coursework and Jupyter notebooks',
      'Contributed to open source and maintained multiple public GitHub repositories',
    ],
    technologies: ['Java', 'Node.js', 'Python', 'MongoDB', 'Android'],
    type: 'freelance',
  },
];

export const education: Education[] = [
  {
    id: '1',
    degree: 'Bachelor of Science in Computer Science & Engineering',
    institution: 'BRAC University',
    location: 'Dhaka, Bangladesh',
    period: '2021 — Present',
    description: 'Studying core CS fundamentals including algorithms, data structures, AI, networking, and software engineering principles.',
    courses: [
      'CSE366 – Artificial Intelligence',
      'CSE412 – Database Systems',
      'CSE489 – Software Engineering',
      'Data Structures & Algorithms',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const socialLinks = {
  github: 'https://github.com/B1nturi',
  linkedin: 'https://linkedin.com/in/jubayerlikhon',
  facebook: 'https://facebook.com/JubayerLikhon.L',
  instagram: 'https://instagram.com/jubayer__likhon',
  email: 'jubayerlikhon@example.com', // Update with real email
};

export const featuredRepos = [
  'Study_Chill',
  'Calculator_Project',
  'CV',
  'CSE366_3_2021-2-60-071',
  'CSE412-Project',
];
