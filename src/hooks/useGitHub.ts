import { useState, useEffect } from 'react';
import type { GitHubUser, GitHubRepo } from '../types';

const BASE = 'https://api.github.com';

function useGitHubUser(username: string) {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cached = sessionStorage.getItem(`gh-user-${username}`);
    if (cached) {
      setUser(JSON.parse(cached));
      setLoading(false);
      return;
    }
    fetch(`${BASE}/users/${username}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch user');
        return r.json();
      })
      .then((data: GitHubUser) => {
        sessionStorage.setItem(`gh-user-${username}`, JSON.stringify(data));
        setUser(data);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [username]);

  return { user, loading, error };
}

function useGitHubRepos(username: string) {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cached = sessionStorage.getItem(`gh-repos-${username}`);
    if (cached) {
      setRepos(JSON.parse(cached));
      setLoading(false);
      return;
    }
    fetch(`${BASE}/users/${username}/repos?per_page=100&sort=updated`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch repos');
        return r.json();
      })
      .then((data: GitHubRepo[]) => {
        const filtered = data.filter(r => !r.fork || r.stargazers_count > 0);
        sessionStorage.setItem(`gh-repos-${username}`, JSON.stringify(filtered));
        setRepos(filtered);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [username]);

  return { repos, loading, error };
}

export { useGitHubUser, useGitHubRepos };
