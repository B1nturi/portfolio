import { ArrowUpRight, Github, MapPin } from 'lucide-react';
import projectData from '../../data/generated-projects.json';
import { portfolio } from '../../data/portfolio';

export function About() {
  const totalStars = projectData.reduce((sum, project) => sum + project.stars, 0);
  const languages = [...new Set(projectData.map(project => project.language).filter((value): value is string => Boolean(value)))];

  return (
    <section id="about" aria-labelledby="about-title" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9">
          <p className="eyebrow">// profile</p>
          <h2 id="about-title" className="section-title mt-3">A little about how I work.</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <article className="bento-card p-6 sm:p-7 lg:col-span-1">
            <p className="eyebrow">About</p>
            <h3 className="mt-4 font-display text-xl font-semibold text-slate-900 dark:text-white">{portfolio.name}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{portfolio.about}</p>
            <p className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <MapPin size={13} className="text-accent" /> Dhaka, Bangladesh · UTC+6
            </p>
          </article>

          <article className="bento-card p-6 sm:p-7 lg:col-span-2">
            <p className="eyebrow">Stack</p>
            <div className="mt-5 grid gap-6 sm:grid-cols-3">
              {portfolio.stack.map(group => (
                <div key={group.label}>
                  <h3 className="mb-3 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">{group.label}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.technologies.map(technology => <span key={technology} className="tech-pill">{technology}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="bento-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-3 lg:flex-row lg:items-center">
            <div>
              <p className="eyebrow">GitHub snapshot · curated repos</p>
              <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                <div><p className="font-display text-2xl font-semibold text-slate-900 dark:text-white">{projectData.length}</p><p className="font-mono text-[10px] text-slate-500">Featured projects</p></div>
                <div><p className="font-display text-2xl font-semibold text-slate-900 dark:text-white">{totalStars}</p><p className="font-mono text-[10px] text-slate-500">Stars across featured repos</p></div>
                <div><p className="font-display text-2xl font-semibold text-slate-900 dark:text-white">{languages.length}</p><p className="font-mono text-[10px] text-slate-500">Primary languages</p></div>
              </div>
            </div>
            <a href={portfolio.links.github} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-accent hover:text-accent dark:border-white/15 dark:text-slate-200 lg:mt-0">
              <Github size={15} /> More on GitHub <ArrowUpRight size={13} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
