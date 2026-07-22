import { GraduationCap } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { education } from '../../data';

export function Education() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="education" className="py-24 bg-surface-light dark:bg-surface-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="mb-16 text-center">
            <p className="font-mono text-accent text-sm mb-3">// learning</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-surface-dark dark:text-white">
              Education
            </h2>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-surface-light-3 dark:bg-surface-dark-3" />
            <div className="space-y-8">
              {education.map((edu, i) => (
                <div key={edu.id} className="relative flex gap-8" style={{ transitionDelay: `${i * 100}ms` }}>
                  <div className="flex-shrink-0 flex items-start">
                    <div className="w-16 h-16 rounded-2xl bg-white dark:bg-surface-dark-3 border border-surface-light-3 dark:border-surface-dark-3 flex items-center justify-center shadow-sm relative z-10">
                      <GraduationCap size={22} className="text-accent" />
                    </div>
                  </div>
                  <div className="flex-1 p-6 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-2 mb-2">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="font-display font-bold text-surface-dark dark:text-white">{edu.degree}</h3>
                        <p className="text-sm font-body text-slate-500">{edu.institution} · {edu.location}</p>
                      </div>
                      <span className="text-xs font-mono text-slate-400 flex-shrink-0">{edu.period}</span>
                    </div>

                    <p className="text-sm font-body text-slate-600 dark:text-slate-400 mb-4">{edu.description}</p>

                    {edu.gpa && (
                      <p className="text-sm font-mono text-accent mb-3">GPA: {edu.gpa}</p>
                    )}

                    <div>
                      <p className="text-xs font-mono text-slate-400 mb-2">// relevant coursework</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.courses.map(course => (
                          <span
                            key={course}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-accent/5 border border-accent/20 text-accent/80"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 font-mono mt-8">
            // Edit src/data/index.ts to update education
          </p>
        </div>
      </div>
    </section>
  );
}
