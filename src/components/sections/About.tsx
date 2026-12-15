import { ArrowUpRight, Github } from 'lucide-react';
import { content } from '../../data/content';
import { portfolio } from '../../data/portfolio';
import { featuredLanguages, featuredProjects } from '../../lib/projects';
import { Reveal } from '../motion/Reveal';
import { TechSphere } from '../motion/TechSphere';

const allTechnologies = portfolio.stack.flatMap(group => group.technologies);

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10">
          <p className="eyebrow">{content.about.eyebrow}</p>
          <h2 id="about-title" className="section-title mt-3">{content.about.title}</h2>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <article className="bento-card spotlight h-full p-6 sm:p-7">
              <p className="eyebrow">{content.about.aboutLabel}</p>
              <h3 className="mt-4 font-display text-xl font-semibold text-slate-900 dark:text-white">{portfolio.name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{portfolio.about}</p>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={0.1}>
            <article className="bento-card spotlight flex h-full flex-col items-center justify-center overflow-hidden p-4">
              <p className="eyebrow self-start px-2 pt-2">{content.about.sphereLabel}</p>
              <TechSphere items={allTechnologies} />
            </article>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={0.2}>
            <article className="bento-card spotlight h-full p-6 sm:p-7">
              <p className="eyebrow">{content.about.stackLabel}</p>
              <div className="mt-5 space-y-6">
                {portfolio.stack.map(group => (
                  <div key={group.label}>
                    <h3 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">{group.label}</h3>
                    <div className="flex flex-wrap gap-2">
                      {group.technologies.map(technology => <span key={technology} className="tech-pill">{technology}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-12" delay={0.1}>
            <article className="bento-card spotlight flex flex-col justify-between p-6 sm:p-7 lg:flex-row lg:items-center">
              <div>
                <p className="eyebrow">{content.about.githubLabel}</p>
                <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                  <div><p className="font-display text-2xl font-semibold text-slate-900 dark:text-white">{featuredProjects.length}</p><p className="font-mono text-[11px] text-slate-500">{content.about.featuredProjectsLabel}</p></div>
                  <div><p className="font-display text-2xl font-semibold text-slate-900 dark:text-white">{featuredLanguages.length}</p><p className="font-mono text-[11px] text-slate-500">{content.about.primaryLanguagesLabel}</p></div>
                </div>
              </div>
              <a href={portfolio.links.github} target="_blank" rel="noopener noreferrer" className="relative z-10 mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-accent hover:text-accent dark:border-white/15 dark:text-slate-200 lg:mt-0">
                <Github size={15} /> {content.about.githubAction} <ArrowUpRight size={13} />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
