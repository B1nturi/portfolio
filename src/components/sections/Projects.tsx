import { useMemo, useState } from 'react';
import { ArrowUpRight, CalendarDays, Star } from 'lucide-react';
import projectData from '../../data/generated-projects.json';

interface CuratedProject {
  repo: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  highlights: string[];
  technologies: string[];
  html_url: string;
  description: string | null;
  stars: number;
  language: string | null;
  topics: string[];
  updated_at: string | null;
}

const projects = projectData as CuratedProject[];

function formatUpdatedAt(value: string | null) {
  if (!value) return 'Date unavailable';
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(value));
}

export function Projects() {
  const [category, setCategory] = useState('All');
  const categories = useMemo(() => ['All', ...new Set(projects.map(project => project.category))], []);
  const visibleProjects = category === 'All' ? projects : projects.filter(project => project.category === category);

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-y border-slate-200/80 bg-slate-50/70 px-4 py-16 dark:border-white/5 dark:bg-white/[0.015] sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">// selected work</p>
            <h2 id="projects-title" className="section-title mt-3">Projects with a purpose.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400">
              A curated selection of software projects, with the problem, approach, and implementation details upfront.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {categories.map(option => (
              <button
                type="button"
                key={option}
                onClick={() => setCategory(option)}
                aria-pressed={category === option}
                className={`rounded-full border px-3 py-1.5 font-mono text-[10px] transition ${category === option ? 'border-accent bg-accent text-surface-dark' : 'border-slate-300 text-slate-600 hover:border-accent hover:text-accent dark:border-white/15 dark:text-slate-300'}`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <article key={project.repo} className="bento-card flex flex-col p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">{String(index + 1).padStart(2, '0')} / {project.category}</p>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white">{project.title}</h3>
                </div>
                <a href={project.html_url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source on GitHub`} className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-accent hover:text-accent dark:border-white/15 dark:text-slate-200">
                  GitHub Source <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="eyebrow">Problem</p>
                  <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-400">{project.problem}</p>
                </div>
                <div>
                  <p className="eyebrow">Solution</p>
                  <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-400">{project.solution}</p>
                </div>
              </div>

              <ul className="mt-5 space-y-2">
                {project.highlights.map(highlight => (
                  <li key={highlight} className="flex gap-2 text-xs leading-5 text-slate-700 dark:text-slate-300">
                    <span className="mt-0.5 text-accent" aria-hidden="true">↳</span>{highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map(technology => <span key={technology} className="tech-pill">{technology}</span>)}
                {project.topics.map(topic => <span key={topic} className="tech-pill">{topic}</span>)}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4 mt-6 font-mono text-[10px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                <span className="inline-flex items-center gap-1"><Star size={12} /> {project.stars} stars</span>
                {project.language && <span>{project.language}</span>}
                <span className="ml-auto inline-flex items-center gap-1"><CalendarDays size={12} /> Updated {formatUpdatedAt(project.updated_at)}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
