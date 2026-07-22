import { useState, useMemo } from 'react';
import { Star, GitFork, ExternalLink, Search, Clock } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { ProjectCardSkeleton } from '../ui/Skeleton';
import { getLangColor, timeAgo } from '../../lib/utils';
import { featuredRepos } from '../../data';
import type { GitHubRepo } from '../../types';

interface ProjectsProps {
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
}

export function Projects({ repos, loading, error }: ProjectsProps) {
  const { ref, isVisible } = useScrollAnimation();
  const [search, setSearch] = useState('');
  const [langFilter, setLangFilter] = useState('All');

  const languages = useMemo(() => {
    const langs = repos.map(r => r.language).filter(Boolean) as string[];
    return ['All', ...Array.from(new Set(langs)).sort()];
  }, [repos]);

  const filtered = useMemo(() => {
    return repos
      .filter(r => !r.archived)
      .filter(r =>
        (langFilter === 'All' || r.language === langFilter) &&
        (r.name.toLowerCase().includes(search.toLowerCase()) ||
          (r.description ?? '').toLowerCase().includes(search.toLowerCase()))
      );
  }, [repos, search, langFilter]);

  const featured = filtered.filter(r => featuredRepos.includes(r.name));
  const rest = filtered.filter(r => !featuredRepos.includes(r.name));

  return (
    <section id="projects" className="py-24 bg-surface-light-2 dark:bg-surface-dark-2">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="mb-12 text-center">
            <p className="font-mono text-accent text-sm mb-3">// my work</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-surface-dark dark:text-white mb-4">
              Projects
            </h2>
            <p className="text-slate-500 font-body max-w-xl mx-auto">
              Fetched live from GitHub — {repos.length} public repositories
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search projects..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-3 text-sm font-body text-surface-dark dark:text-white placeholder-slate-400 focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {languages.slice(0, 8).map(lang => (
                <button
                  key={lang}
                  onClick={() => setLangFilter(lang)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                    langFilter === lang
                      ? 'bg-accent text-surface-dark border-accent'
                      : 'border-surface-light-3 dark:border-surface-dark-3 text-slate-600 dark:text-slate-400 hover:border-accent/40 hover:text-accent bg-white dark:bg-surface-dark-3'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="text-center py-12 text-red-500 font-body">
              ⚠️ Could not load GitHub repos. <a href="https://github.com/B1nturi" className="underline">View on GitHub</a>
            </div>
          )}

          {/* Featured */}
          {featured.length > 0 && !loading && (
            <div className="mb-10">
              <h3 className="font-display font-bold text-sm text-accent mb-4 flex items-center gap-2">
                <Star size={14} /> Featured Projects
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {featured.map(repo => <RepoCard key={repo.id} repo={repo} featured />)}
              </div>
            </div>
          )}

          {/* All repos */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <ProjectCardSkeleton key={i} />)
              : rest.map(repo => <RepoCard key={repo.id} repo={repo} />)
            }
          </div>

          {!loading && filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400 font-body">
              No projects match your search.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function RepoCard({ repo, featured }: { repo: GitHubRepo; featured?: boolean }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block p-5 rounded-2xl border transition-all hover:-translate-y-1 hover:shadow-xl ${
        featured
          ? 'border-accent/30 bg-gradient-to-br from-accent/5 to-transparent dark:from-accent/8 dark:to-surface-dark-3/50 hover:border-accent/60 hover:shadow-accent/10'
          : 'border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-3/40 hover:border-accent/30 hover:shadow-accent/5'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-display font-semibold text-surface-dark dark:text-white group-hover:text-accent transition-colors text-sm leading-snug flex-1 mr-2">
          {repo.name.replace(/_/g, ' ')}
        </h3>
        <ExternalLink size={14} className="text-slate-400 flex-shrink-0 mt-0.5 group-hover:text-accent transition-colors" />
      </div>

      <p className="text-xs font-body text-slate-500 dark:text-slate-400 mb-4 leading-relaxed line-clamp-2 min-h-[2.5rem]">
        {repo.description ?? 'No description provided.'}
      </p>

      {/* Language */}
      {repo.language && (
        <div className="flex items-center gap-1.5 mb-3">
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: getLangColor(repo.language) }}
          />
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">{repo.language}</span>
        </div>
      )}

      {/* Topics */}
      {repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {repo.topics.slice(0, 4).map(t => (
            <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-accent/10 text-accent border border-accent/20">
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
        <span className="flex items-center gap-1">
          <Star size={11} />
          {repo.stargazers_count}
        </span>
        <span className="flex items-center gap-1">
          <GitFork size={11} />
          {repo.forks_count}
        </span>
        <span className="flex items-center gap-1 ml-auto">
          <Clock size={11} />
          {timeAgo(repo.updated_at)}
        </span>
      </div>
    </a>
  );
}
