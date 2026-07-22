import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { skillGroups } from '../../data';

export function Skills() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 bg-surface-light dark:bg-surface-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="mb-16 text-center">
            <p className="font-mono text-accent text-sm mb-3">// tech stack</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-surface-dark dark:text-white">
              Skills & Technologies
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, gi) => (
              <div
                key={group.category}
                className="p-6 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-2 hover:border-accent/30 transition-all group"
                style={{ transitionDelay: `${gi * 60}ms` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{group.icon}</span>
                  <h3 className="font-display font-bold text-surface-dark dark:text-white">{group.category}</h3>
                </div>
                <div className="space-y-4">
                  {group.skills.map(skill => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-sm font-body font-medium text-slate-700 dark:text-slate-300">{skill.name}</span>
                        <span className="text-xs font-mono text-slate-400">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 bg-surface-light-3 dark:bg-surface-dark-3 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%',
                            backgroundColor: skill.color ?? '#00D4AA',
                            transitionDelay: `${gi * 60 + 200}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
