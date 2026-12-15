import githubData from '../data/generated-projects.json';
import { portfolio } from '../data/portfolio';
import { projects } from '../data/projects';

interface GithubMetadata {
  repo: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics: string[];
  updated_at: string | null;
}

const metadataByRepo = new Map((githubData as GithubMetadata[]).map(entry => [entry.repo, entry]));

/** Projects from data/projects.ts, joined with the GitHub details the build saved, and numbered in display order. */
export const featuredProjects = projects.map((project, index) => {
  const github = metadataByRepo.get(project.repo);
  return {
    ...project,
    number: String(index + 1).padStart(2, '0'),
    url: github?.html_url ?? `${portfolio.links.github}/${project.repo}`,
    language: github?.language ?? null,
    topics: github?.topics ?? [],
    updatedAt: github?.updated_at ?? null,
  };
});

export const featuredLanguages = [...new Set(featuredProjects.map(project => project.language).filter((value): value is string => Boolean(value)))];
