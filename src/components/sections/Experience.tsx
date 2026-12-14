import { BriefcaseBusiness } from 'lucide-react';
import { portfolio } from '../../data/portfolio';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bento-card p-6 sm:p-8">
      <p className="eyebrow">// experience</p>
      <h2 id="experience-title" className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Building through projects.</h2>
      <div className="mt-7 space-y-7">
        {portfolio.experience.map(item => (
          <article key={`${item.title}-${item.period}`} className="relative border-l border-slate-200 pl-5 dark:border-white/10">
            <span className="absolute -left-[7px] top-0 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-accent bg-white dark:bg-surface-dark">
              <BriefcaseBusiness size={8} className="text-accent" />
            </span>
            <div className="flex flex-col justify-between gap-2 sm:flex-row">
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-500">{item.organization} · {item.location}</p>
              </div>
              <span className="font-mono text-[10px] text-slate-500">{item.period}</span>
            </div>
            <ul className="mt-4 space-y-2">
              {item.highlights.map(highlight => (
                <li key={highlight} className="flex gap-2 text-xs leading-5 text-slate-600 dark:text-slate-400">
                  <span className="text-accent" aria-hidden="true">—</span>{highlight}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.technologies.map(technology => <span key={technology} className="tech-pill">{technology}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
