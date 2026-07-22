import { BookOpen, Star, GitFork, Users } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { getLangColor } from '../../lib/utils';
import { Skeleton } from '../ui/Skeleton';
import type { GitHubUser, GitHubRepo } from '../../types';
import { GITHUB_USERNAME } from '../../data';

interface StatsProps {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
}

export function Stats({ user, repos, loading }: StatsProps) {
  const { ref, isVisible } = useScrollAnimation();

  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalForks = repos.reduce((s, r) => s + r.forks_count, 0);

  const langCounts = repos.reduce<Record<string, number>>((acc, r) => {
    if (r.language) acc[r.language] = (acc[r.language] ?? 0) + 1;
    return acc;
  }, {});
  const topLangs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const total = topLangs.reduce((s, [, c]) => s + c, 0);

  const stats = [
    { icon: BookOpen, label: 'Repositories', value: user?.public_repos ?? '—' },
    { icon: Star, label: 'Total Stars', value: totalStars },
    { icon: GitFork, label: 'Total Forks', value: totalForks },
    { icon: Users, label: 'Followers', value: user?.followers ?? '—' },
  ];

  return (
    <section id="stats" className="py-24 bg-surface-light dark:bg-surface-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="mb-16 text-center">
            <p className="font-mono text-accent text-sm mb-3">// github activity</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-surface-dark dark:text-white">
              GitHub Statistics
            </h2>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {stats.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="p-5 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-2 text-center hover:border-accent/30 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3">
                  <Icon size={20} className="text-accent" />
                </div>
                {loading ? (
                  <Skeleton className="h-7 w-16 mx-auto mb-1" />
                ) : (
                  <p className="font-display font-extrabold text-2xl text-surface-dark dark:text-white">{value}</p>
                )}
                <p className="text-xs font-body text-slate-500 mt-1">{label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Language breakdown */}
            <div className="p-6 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-2">
              <h3 className="font-display font-bold text-surface-dark dark:text-white mb-5">Most Used Languages</h3>
              {loading ? (
                <div className="space-y-3">
                  {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-8" />)}
                </div>
              ) : (
                <>
                  {/* Bar visual */}
                  <div className="flex h-4 rounded-full overflow-hidden mb-5 gap-0.5">
                    {topLangs.map(([lang, count]) => (
                      <div
                        key={lang}
                        className="h-full transition-all duration-1000 rounded-sm"
                        style={{
                          width: isVisible ? `${(count / total) * 100}%` : '0%',
                          backgroundColor: getLangColor(lang),
                        }}
                        title={`${lang}: ${Math.round((count / total) * 100)}%`}
                      />
                    ))}
                  </div>
                  <div className="space-y-2.5">
                    {topLangs.map(([lang, count]) => (
                      <div key={lang} className="flex items-center gap-3">
                        <span
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ backgroundColor: getLangColor(lang) }}
                        />
                        <span className="text-sm font-body text-slate-700 dark:text-slate-300 flex-1">{lang}</span>
                        <span className="text-xs font-mono text-slate-400">{Math.round((count / total) * 100)}%</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* GitHub README stats images */}
            <div className="space-y-4">
              <div className="p-6 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-2">
                <h3 className="font-display font-bold text-surface-dark dark:text-white mb-4">GitHub Stats Card</h3>
                <img
                  src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&theme=dark&hide_border=true&include_all_commits=true&count_private=true&bg_color=0A0F1E&title_color=00D4AA&text_color=94a3b8&icon_color=00D4AA`}
                  alt="GitHub Stats"
                  className="w-full rounded-xl"
                  loading="lazy"
                />
              </div>
              <div className="p-6 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-2">
                <h3 className="font-display font-bold text-surface-dark dark:text-white mb-4">Contribution Streak</h3>
                <img
                  src={`https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&theme=dark&hide_border=true&background=0A0F1E&stroke=00D4AA&ring=00D4AA&fire=00B894&currStreakLabel=00D4AA`}
                  alt="Contribution Streak"
                  className="w-full rounded-xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
