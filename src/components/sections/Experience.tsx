import { BriefcaseBusiness } from 'lucide-react';
import { content } from '../../data/content';
import { portfolio } from '../../data/portfolio';
import { Reveal } from '../motion/Reveal';
import { Timeline, TimelineItem } from '../motion/Timeline';

export function Experience() {
  return (
    <Reveal>
      <section id="experience" aria-labelledby="experience-title" className="bento-card spotlight h-full p-6 sm:p-8">
        <p className="eyebrow">{content.experience.eyebrow}</p>
        <h2 id="experience-title" className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{content.experience.title}</h2>
        <Timeline>
          {portfolio.experience.map((item, index) => (
            <TimelineItem key={`${item.title}-${item.period}`} index={index} icon={<BriefcaseBusiness size={8} className="text-accent" />}>
              <div className="flex flex-col justify-between gap-2 sm:flex-row">
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{item.organization} · {item.location}</p>
                </div>
                <span className="font-mono text-[11px] text-slate-500">{item.period}</span>
              </div>
              <p className="eyebrow mt-4">{content.experience.highlightsLabel}</p>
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
            </TimelineItem>
          ))}
        </Timeline>
      </section>
    </Reveal>
  );
}
