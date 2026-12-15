import { GraduationCap } from 'lucide-react';
import { content } from '../../data/content';
import { portfolio } from '../../data/portfolio';
import { Reveal } from '../motion/Reveal';
import { Timeline, TimelineItem } from '../motion/Timeline';

export function Education() {
  return (
    <Reveal delay={0.1}>
      <section id="education" aria-labelledby="education-title" className="bento-card spotlight h-full p-6 sm:p-8">
        <p className="eyebrow">{content.education.eyebrow}</p>
        <h2 id="education-title" className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{content.education.title}</h2>
        <Timeline>
          {portfolio.education.map((item, index) => (
            <TimelineItem key={`${item.institution}-${item.period}`} index={index} icon={<GraduationCap size={9} className="text-accent" />}>
              <div className="flex flex-col justify-between gap-2 sm:flex-row">
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">{item.qualification}</h3>
                  <p className="mt-1 text-xs text-slate-500">{item.institution} · {item.location}</p>
                </div>
                <span className="font-mono text-[11px] text-slate-500">{item.period}</span>
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-600 dark:text-slate-400">{item.summary}</p>
              <p className="eyebrow mt-4">{content.education.courseworkLabel}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.coursework.map(course => <span key={course} className="tech-pill">{course}</span>)}
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </section>
    </Reveal>
  );
}
