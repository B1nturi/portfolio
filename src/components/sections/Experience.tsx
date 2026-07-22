import { Briefcase, Code2 } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { experiences } from '../../data';

const TYPE_CONFIG = {
  work: { label: 'Full-time', color: 'bg-blue-500/10 text-blue-500 border-blue-500/30' },
  internship: { label: 'Internship', color: 'bg-purple-500/10 text-purple-500 border-purple-500/30' },
  freelance: { label: 'Freelance', color: 'bg-accent/10 text-accent border-accent/30' },
};

export function Experience() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-24 bg-surface-light-2 dark:bg-surface-dark-2">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="mb-16 text-center">
            <p className="font-mono text-accent text-sm mb-3">// career</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-surface-dark dark:text-white">
              Experience
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-surface-light-3 dark:bg-surface-dark-3" />

            <div className="space-y-8">
              {experiences.map((exp, i) => {
                const typeConf = TYPE_CONFIG[exp.type];
                return (
                  <div
                    key={exp.id}
                    className="relative flex gap-8"
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    {/* Dot */}
                    <div className="relative flex-shrink-0 flex items-start">
                      <div className="w-16 h-16 rounded-2xl bg-white dark:bg-surface-dark-3 border border-surface-light-3 dark:border-surface-dark-3 flex items-center justify-center shadow-sm relative z-10">
                        <Briefcase size={22} className="text-accent" />
                      </div>
                    </div>

                    {/* Card */}
                    <div className="flex-1 p-6 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-3/40 mb-2">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <div>
                          <h3 className="font-display font-bold text-surface-dark dark:text-white">{exp.title}</h3>
                          <p className="text-sm font-body text-slate-500">{exp.company} · {exp.location}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-mono border ${typeConf.color}`}>
                            {typeConf.label}
                          </span>
                          <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                        </div>
                      </div>

                      <ul className="space-y-2 mb-4">
                        {exp.description.map((d, j) => (
                          <li key={j} className="text-sm font-body text-slate-600 dark:text-slate-400 flex gap-2">
                            <span className="text-accent mt-0.5 flex-shrink-0">›</span>
                            {d}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map(tech => (
                          <span key={tech} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-surface-light-2 dark:bg-surface-dark-2 border border-surface-light-3 dark:border-surface-dark-3 text-slate-600 dark:text-slate-400">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* "More coming" placeholder */}
              <div className="relative flex gap-8 opacity-50">
                <div className="flex-shrink-0 flex items-start">
                  <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-surface-light-3 dark:border-surface-dark-3 flex items-center justify-center relative z-10">
                    <Code2 size={20} className="text-slate-400" />
                  </div>
                </div>
                <div className="flex-1 p-6 rounded-2xl border-2 border-dashed border-surface-light-3 dark:border-surface-dark-3 flex items-center">
                  <p className="text-sm font-body text-slate-400 italic">More experience coming soon…</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 font-mono mt-8">
            // Edit src/data/index.ts to update experience
          </p>
        </div>
      </div>
    </section>
  );
}
