import githubData from '../data/generated-projects.json';
import { portfolio } from '../data/portfolio';
import { projects } from '../data/projects';
import { resolveAssetUrl } from './assets';

interface GithubMetadata {
  repo: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics: string[];
  updated_at: string | null;
}

const metadataByRepo = new Map((githubData as GithubMetadata[]).map(entry => [entry.repo, entry]));

function mergeTags(technologies: string[], topics: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const tag of [...technologies, ...topics]) {
    const key = tag.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(tag.trim());
  }
  return result;
}

/** Projects from data/projects.ts, joined with the GitHub details the build saved, and numbered in display order. */
export const featuredProjects = projects.map((project, index) => {
  const github = metadataByRepo.get(project.repo);
  const topics = github?.topics ?? [];
  return {
    ...project,
    number: String(index + 1).padStart(2, '0'),
    url: github?.html_url ?? `${portfolio.links.github}/${project.repo}`,
    imageUrl: resolveAssetUrl(project.image),
    language: github?.language ?? null,
    topics,
    tags: mergeTags(project.technologies, topics),
    updatedAt: github?.updated_at ?? null,
  };
});

export const featuredLanguages = [...new Set(featuredProjects.map(project => project.language).filter((value): value is string => Boolean(value)))];
