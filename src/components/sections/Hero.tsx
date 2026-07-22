import { useEffect, useState } from 'react';
import { Github, Mail, ChevronDown, Sparkles } from 'lucide-react';
import type { GitHubUser } from '../../types';
import { socialLinks } from '../../data';

interface HeroProps {
  user: GitHubUser | null;
  loading: boolean;
}

const TITLES = [
  'Software Developer',
  'DevOps Enthusiast',
  'Android Developer',
  'Full-Stack Builder',
];

export function Hero({ user, loading }: HeroProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = TITLES[titleIndex];
    let i = typing ? displayed.length : displayed.length - 1;

    const timer = setTimeout(() => {
      if (typing) {
        if (i < target.length) {
          setDisplayed(target.slice(0, i + 1));
        } else {
          setTimeout(() => setTyping(false), 1800);
        }
      } else {
        if (i >= 0) {
          setDisplayed(target.slice(0, i));
        } else {
          setTitleIndex(idx => (idx + 1) % TITLES.length);
          setTyping(true);
        }
      }
    }, typing ? 80 : 45);

    return () => clearTimeout(timer);
  }, [displayed, typing, titleIndex]);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-surface-light dark:bg-surface-dark">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,212,170,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,170,0.03)_1px,transparent_1px)] bg-[size:72px_72px] dark:opacity-100 opacity-40" />

      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-20 flex flex-col lg:flex-row items-center gap-16">
        {/* Text content */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 mb-8">
            <Sparkles size={14} className="text-accent" />
            <span className="text-sm font-mono text-accent">Available for opportunities</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight text-surface-dark dark:text-white mb-4">
            Hi, I'm{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
              {loading ? 'Jubayer' : (user?.name?.split(' ')[0] ?? 'Jubayer')}
            </span>
          </h1>

          <div className="h-12 mb-6">
            <p className="font-display text-xl sm:text-2xl font-semibold text-slate-600 dark:text-slate-300">
              <span className="text-accent">&gt;</span>{' '}
              <span>{displayed}</span>
              <span className="inline-block w-0.5 h-6 bg-accent ml-1 animate-pulse" />
            </p>
          </div>

          <p className="font-body text-slate-600 dark:text-slate-400 text-lg max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            Passionate developer from Bangladesh 🇧🇩 diving deep into DevOps & Android development.
            Always eager to learn, build, and explore new technologies.
          </p>

          <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start">
            <button
              onClick={scrollToProjects}
              className="px-6 py-3 rounded-xl bg-accent text-surface-dark font-display font-bold text-sm hover:bg-accent-dark transition-all hover:shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5 active:translate-y-0"
            >
              View Projects
            </button>
            <button
              onClick={scrollToContact}
              className="px-6 py-3 rounded-xl border border-surface-light-3 dark:border-surface-dark-3 font-display font-bold text-sm text-slate-700 dark:text-slate-300 hover:border-accent/50 hover:text-accent transition-all flex items-center gap-2"
            >
              <Mail size={16} />
              Contact Me
            </button>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl border border-surface-light-3 dark:border-surface-dark-3 font-display font-bold text-sm text-slate-700 dark:text-slate-300 hover:border-accent/50 hover:text-accent transition-all flex items-center gap-2"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>

          {/* Stats row */}
          {user && (
            <div className="mt-12 flex items-center gap-8 justify-center lg:justify-start">
              {[
                { label: 'Repositories', value: user.public_repos },
                { label: 'Followers', value: user.followers },
                { label: 'Following', value: user.following },
              ].map(stat => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="font-display font-bold text-2xl text-surface-dark dark:text-white">{stat.value}</p>
                  <p className="text-xs text-slate-500 font-body">{stat.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-64 h-64 lg:w-80 lg:h-80 relative">
            {/* Spinning ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/30 animate-spin" style={{ animationDuration: '20s' }} />
            <div className="absolute inset-4 rounded-full border border-accent/20" />

            {/* Avatar */}
            <div className="absolute inset-6 rounded-full overflow-hidden border-2 border-accent/40 shadow-2xl shadow-accent/20">
              {loading ? (
                <div className="w-full h-full bg-surface-light-3 dark:bg-surface-dark-3 animate-pulse" />
              ) : (
                <img
                  src={user?.avatar_url ?? `https://avatars.githubusercontent.com/u/114001916?v=4`}
                  alt="Jubayer Alam Likhon"
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-2 -right-2 bg-white dark:bg-surface-dark-2 border border-surface-light-3 dark:border-surface-dark-3 rounded-2xl px-3 py-2 shadow-xl">
              <p className="text-xs font-mono text-accent font-medium">26+ repos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce opacity-60">
        <span className="text-xs font-mono text-slate-500">scroll</span>
        <ChevronDown size={16} className="text-slate-400" />
      </div>
    </section>
  );
}
