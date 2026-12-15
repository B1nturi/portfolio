import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { content } from '../../data/content';
import { EASE } from '../../lib/motion';
import { featuredProjects as projects } from '../../lib/projects';
import { Reveal } from '../motion/Reveal';
import { TiltCard } from '../motion/TiltCard';

function formatUpdatedAt(value: string | null) {
  if (!value) return 'Date unavailable';
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(value));
}

export function Projects() {
  const [category, setCategory] = useState('All');
  const categories = useMemo(() => ['All', ...new Set(projects.map(project => project.category))], []);
  const visibleProjects = category === 'All' ? projects : projects.filter(project => project.category === category);

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-y border-slate-200/80 bg-slate-50/60 px-4 py-16 backdrop-blur-[2px] dark:border-white/5 dark:bg-white/[0.012] sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">{content.projects.eyebrow}</p>
            <h2 id="projects-title" className="section-title mt-3">{content.projects.title}</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400">{content.projects.intro}</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {categories.map(option => (
              <button
                type="button"
                key={option}
                onClick={() => setCategory(option)}
                aria-pressed={category === option}
                className={`relative rounded-full border px-3 py-1.5 font-mono text-[10px] transition ${category === option ? 'border-accent text-surface-dark' : 'border-slate-300 text-slate-600 hover:border-accent hover:text-accent dark:border-white/15 dark:text-slate-300'}`}
              >
                {category === option && (
                  <motion.span layoutId="filter-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} className="absolute inset-0 rounded-full bg-accent" />
                )}
                <span className="relative">{option}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.div
                key={project.repo}
                layout
                initial={{ opacity: 0, y: 40, rotateX: -12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
                viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                transition={{ duration: 0.8, ease: EASE, delay: (index % 2) * 0.1 }}
                style={{ transformPerspective: 1000 }}
              >
                <TiltCard className="bento-card spotlight flex h-full flex-col p-5 sm:p-7">
                  <article className="preserve-3d flex h-full flex-col">
                    <div className="preserve-3d flex items-start justify-between gap-4">
                      <div className="depth-2">
                        <p className="eyebrow">{project.number} / {project.category}</p>
                        <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-slate-900 dark:text-white">{project.title}</h3>
                      </div>
                      <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source on GitHub`} className="depth-3 relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white/70 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-accent hover:text-accent dark:border-white/15 dark:bg-surface-dark/60 dark:text-slate-200">
                        GitHub Source <ArrowUpRight size={14} />
                      </a>
                    </div>

                    <div className="depth-1 mt-6 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="eyebrow">Problem</p>
                        <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-400">{project.problem}</p>
                      </div>
                      <div>
                        <p className="eyebrow">Solution</p>
                        <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-400">{project.solution}</p>
                      </div>
                    </div>

                    <ul className="depth-1 mt-5 space-y-2">
                      {project.highlights.map(highlight => (
                        <li key={highlight} className="flex gap-2 text-xs leading-5 text-slate-700 dark:text-slate-300">
                          <span className="mt-0.5 text-accent" aria-hidden="true">↳</span>{highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="depth-2 mt-5 flex flex-wrap gap-2">
                      {project.technologies.map(technology => <span key={technology} className="tech-pill">{technology}</span>)}
                      {project.topics.map(topic => <span key={topic} className="tech-pill">{topic}</span>)}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4 font-mono text-[10px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                      {project.language && <span>{project.language}</span>}
                      <span className="ml-auto inline-flex items-center gap-1"><CalendarDays size={12} /> Updated {formatUpdatedAt(project.updatedAt)}</span>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
