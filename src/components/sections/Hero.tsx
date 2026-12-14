import { useEffect, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Clock3, Github, MapPin } from 'lucide-react';
import { CV_URL, portfolio } from '../../data/portfolio';

function useDhakaTime() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return new Intl.DateTimeFormat('en-GB', {
    timeZone: portfolio.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(time);
}

export function Hero() {
  const clock = useDhakaTime();

  return (
    <section id="home" aria-labelledby="hero-title" className="px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
      <div className="mx-auto grid max-w-6xl items-stretch gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="flex flex-col justify-center py-8 lg:py-12">
          <div className="mb-7 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/5 px-3 py-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Open to opportunities · Dhaka, Bangladesh
          </div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Software Engineer
          </p>
          <h1 id="hero-title" className="max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            Building useful software, <span className="text-accent">end to end.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
            {portfolio.bio}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-surface-dark transition hover:-translate-y-0.5 hover:bg-accent-light">
              View Projects <ArrowUpRight size={16} />
            </a>
            <a href={CV_URL} download className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-accent hover:text-accent dark:border-white/15 dark:text-slate-100">
              <ArrowDownToLine size={16} /> Download CV
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {portfolio.availability.map(option => <span key={option}>{option}</span>)}
          </div>
        </div>

        <aside aria-label="Profile summary" className="bento-card flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-start justify-between">
            <div>
              <p className="eyebrow">Local time</p>
              <p className="mt-3 font-mono text-3xl tracking-tight text-slate-900 dark:text-white tabular-nums">{clock}</p>
              <p className="mt-1 font-mono text-xs text-slate-500">UTC+6 · Dhaka</p>
            </div>
            <Clock3 size={18} className="text-accent" aria-hidden="true" />
          </div>

          <div className="my-8 border-t border-slate-200 dark:border-white/10" />

          <div>
            <p className="eyebrow">Based in</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-100">
              <MapPin size={15} className="text-accent" /> Dhaka, Bangladesh
            </p>
          </div>

          <div className="mt-7">
            <p className="eyebrow">Core stack</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['TypeScript', 'React', 'Node.js', 'SQL'].map(skill => <span key={skill} className="tech-pill">{skill}</span>)}
            </div>
          </div>

          <div className="mt-8 flex gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
            <a href={portfolio.links.github} target="_blank" rel="noopener noreferrer" aria-label="Open GitHub profile" className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-accent dark:text-slate-300">
              <Github size={15} /> GitHub <ArrowUpRight size={12} />
            </a>
            <a href={portfolio.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile" className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-accent dark:text-slate-300">
              LinkedIn <ArrowUpRight size={12} />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
