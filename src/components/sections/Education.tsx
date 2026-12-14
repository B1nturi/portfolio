import { GraduationCap } from 'lucide-react';
import { portfolio } from '../../data/portfolio';

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="bento-card p-6 sm:p-8">
      <p className="eyebrow">// education</p>
      <h2 id="education-title" className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Learning by design.</h2>
      <div className="mt-7 space-y-7">
        {portfolio.education.map(item => (
          <article key={`${item.institution}-${item.period}`} className="relative border-l border-slate-200 pl-5 dark:border-white/10">
            <span className="absolute -left-[7px] top-0 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-accent bg-white dark:bg-surface-dark">
              <GraduationCap size={9} className="text-accent" />
            </span>
            <div className="flex flex-col justify-between gap-2 sm:flex-row">
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">{item.qualification}</h3>
                <p className="mt-1 text-xs text-slate-500">{item.institution} · {item.location}</p>
              </div>
              <span className="font-mono text-[10px] text-slate-500">{item.period}</span>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-600 dark:text-slate-400">{item.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.coursework.map(course => <span key={course} className="tech-pill">{course}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
