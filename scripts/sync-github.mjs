import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = resolve(root, 'src/data/projects.txt');
const outputPath = resolve(root, 'src/data/generated-projects.json');
const username = 'B1nturi';

function parseProjects(text) {
  const blocks = text.split(/^---\s*$/m).map(block => block.trim()).filter(Boolean);

  return blocks.map((block, index) => {
    const fields = {};
    for (const line of block.split(/\r?\n/)) {
      const separator = line.indexOf(':');
      if (separator < 1) throw new Error(`Invalid project field in block ${index + 1}: ${line}`);
      const key = line.slice(0, separator).trim();
      const value = line.slice(separator + 1).trim();
      if (key in fields) throw new Error(`Duplicate "${key}" field in project block ${index + 1}`);
      fields[key] = value;
    }

    for (const key of ['repo', 'title', 'category', 'problem', 'solution', 'highlights', 'technologies']) {
      if (!fields[key]) throw new Error(`Project block ${index + 1} is missing "${key}"`);
    }
    if (!/^[A-Za-z0-9._-]+$/.test(fields.repo) || fields.repo.toLowerCase() === 'portfolio') {
      throw new Error(`Invalid or excluded repository name "${fields.repo}"`);
    }

    return {
      repo: fields.repo,
      title: fields.title,
      category: fields.category,
      problem: fields.problem,
      solution: fields.solution,
      highlights: fields.highlights.split(';').map(value => value.trim()).filter(Boolean),
      technologies: fields.technologies.split(',').map(value => value.trim()).filter(Boolean),
    };
  });
}

async function readPreviousOutput() {
  try {
    return JSON.parse(await readFile(outputPath, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function fetchMetadata(repo) {
  const response = await fetch(`https://api.github.com/repos/${username}/${encodeURIComponent(repo)}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'B1nturi-portfolio-build',
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
  return response.json();
}

const curatedProjects = parseProjects(await readFile(sourcePath, 'utf8'));
const previousProjects = await readPreviousOutput();
const previousByRepo = new Map(previousProjects.map(project => [project.repo, project]));
const synced = await Promise.all(curatedProjects.map(async project => {
  const previous = previousByRepo.get(project.repo);
  let metadata = previous ?? {};
  try {
    const live = await fetchMetadata(project.repo);
    metadata = {
      html_url: live.html_url,
      description: live.description,
      stars: live.stargazers_count,
      language: live.language,
      topics: live.topics ?? [],
      updated_at: live.updated_at,
    };
  } catch (error) {
    console.warn(`GitHub metadata unavailable for ${project.repo}; using saved metadata where available (${error.message}).`);
  }

  return {
    ...project,
    html_url: metadata.html_url ?? `https://github.com/${username}/${project.repo}`,
    description: metadata.description ?? null,
    stars: Number.isInteger(metadata.stars) ? metadata.stars : 0,
    language: metadata.language ?? null,
    topics: Array.isArray(metadata.topics) ? metadata.topics : [],
    updated_at: metadata.updated_at ?? null,
  };
}));

await writeFile(outputPath, `${JSON.stringify(synced, null, 2)}\n`, 'utf8');
console.log(`Synced GitHub metadata for ${synced.length} curated project${synced.length === 1 ? '' : 's'}.`);
