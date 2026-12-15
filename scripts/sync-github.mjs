// Reads the repo names listed in src/data/projects.ts and saves each repo's public GitHub details
// (URL, description, language, topics, last update) to src/data/generated-projects.json.
// The project text itself stays in projects.ts; this file only holds what GitHub knows.
// If GitHub can't be reached or rate-limits the build, the previously saved details are kept.

import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = resolve(root, 'src/data/projects.ts');
const profilePath = resolve(root, 'src/data/portfolio.ts');
const outputPath = resolve(root, 'src/data/generated-projects.json');

/** Pulls a simple `key: 'value'` string out of a data file. Values must sit on one line. */
function readStringFields(source, key) {
  const pattern = new RegExp(`^\\s*${key}:\\s*(['"])(.*?)\\1\\s*,?\\s*$`, 'gm');
  return [...source.matchAll(pattern)].map(match => match[2]);
}

const [username] = readStringFields(await readFile(profilePath, 'utf8'), 'username');
if (!username) throw new Error('Could not find `username` in src/data/portfolio.ts');

const repos = readStringFields(await readFile(sourcePath, 'utf8'), 'repo');
if (repos.length === 0) throw new Error('No `repo` entries found in src/data/projects.ts');
for (const repo of repos) {
  if (!/^[A-Za-z0-9._-]+$/.test(repo)) throw new Error(`Invalid repository name "${repo}" in src/data/projects.ts`);
}
const duplicate = repos.find((repo, index) => repos.indexOf(repo) !== index);
if (duplicate) throw new Error(`Repository "${duplicate}" is listed twice in src/data/projects.ts`);

async function readPreviousOutput() {
  try {
    return JSON.parse(await readFile(outputPath, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function fetchMetadata(repo) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': `${username}-portfolio-build`,
  };
  // Optional: authenticated requests get a much higher rate limit (set in CI from the workflow's GITHUB_TOKEN).
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const response = await fetch(`https://api.github.com/repos/${username}/${encodeURIComponent(repo)}`, {
    headers,
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
  return response.json();
}

const previousByRepo = new Map((await readPreviousOutput()).map(entry => [entry.repo, entry]));

const synced = await Promise.all(repos.map(async repo => {
  let metadata = previousByRepo.get(repo) ?? {};
  try {
    const live = await fetchMetadata(repo);
    metadata = {
      html_url: live.html_url,
      description: live.description,
      language: live.language,
      topics: live.topics ?? [],
      updated_at: live.updated_at,
    };
  } catch (error) {
    console.warn(`GitHub metadata unavailable for ${repo}; using saved metadata where available (${error.message}).`);
  }

  return {
    repo,
    html_url: metadata.html_url ?? `https://github.com/${username}/${repo}`,
    description: metadata.description ?? null,
    language: metadata.language ?? null,
    topics: Array.isArray(metadata.topics) ? metadata.topics : [],
    updated_at: metadata.updated_at ?? null,
  };
}));

await writeFile(outputPath, `${JSON.stringify(synced, null, 2)}\n`, 'utf8');
console.log(`Synced GitHub metadata for ${synced.length} project${synced.length === 1 ? '' : 's'}.`);
