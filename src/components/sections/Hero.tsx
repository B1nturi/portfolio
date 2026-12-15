import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownToLine, ArrowUpRight, Clock3, Github, Linkedin, MapPin } from 'lucide-react';
import { content } from '../../data/content';
import { portfolio } from '../../data/portfolio';
import { resolveAssetUrl } from '../../lib/assets';
import { EASE, usePrefersReducedMotion } from '../../lib/motion';
import { Magnetic } from '../motion/Magnetic';

const cvHref = resolveAssetUrl(portfolio.cvUrl);

const clockFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: portfolio.timezone,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

function LocalClock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span className="tabular-nums">{clockFormat.format(time)}</span>;
}

const word = {
  hidden: { opacity: 0, y: '0.45em', rotateX: -45 },
  shown: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.8, ease: EASE } },
};

const headline = [...content.hero.headline.lead.split(/\s+/), ...content.hero.headline.accent.split(/\s+/)];
const focusTechnologies = portfolio.stack[0].technologies.slice(0, 4);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 70]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      className="hero-section relative isolate overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pb-24 sm:pt-36 lg:min-h-[92svh] lg:pt-40"
    >
      <div aria-hidden="true" className="hero-ambient">
        <span className="hero-orbit hero-orbit-one" />
        <span className="hero-orbit hero-orbit-two" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative z-10"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1.5 font-mono text-[11px] text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {content.hero.badge}
          </div>

          <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            {portfolio.role} <span className="text-accent">//</span> {portfolio.location}
          </p>

          <motion.h1
            id="hero-title"
            aria-label={`${content.hero.headline.lead} ${content.hero.headline.accent}`}
            initial="hidden"
            animate="shown"
            style={{ perspective: 800 }}
            className="max-w-4xl font-display text-[2.8rem] font-semibold leading-[1.02] tracking-[-0.06em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl xl:text-[5.5rem]"
          >
            {headline.map((text, index) => (
              <motion.span
                key={`${text}-${index}`}
                aria-hidden="true"
                variants={word}
                style={{ transformOrigin: '50% 100%' }}
                className={`inline-block ${index >= content.hero.headline.lead.split(/\s+/).length ? 'text-accent' : ''}`}
              >
                {text}{index < headline.length - 1 && '\u00a0'}
              </motion.span>
            ))}
          </motion.h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
            {portfolio.bio}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-surface-dark shadow-[0_12px_36px_-14px_rgb(0_212_170/0.8)] transition hover:-translate-y-0.5 hover:bg-accent-light">
                {content.hero.actions.projects} <ArrowUpRight size={16} />
              </a>
            </Magnetic>
            {cvHref && (
              <Magnetic>
                <a href={cvHref} download className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-5 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur transition hover:-translate-y-0.5 hover:border-accent hover:text-accent dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-100">
                  <ArrowDownToLine size={16} /> {content.hero.actions.cv}
                </a>
              </Magnetic>
            )}
            <div className="flex items-center gap-1">
              <a href={portfolio.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-xl p-3 text-slate-500 transition hover:bg-white/5 hover:text-accent dark:text-slate-400">
                <Github size={18} />
              </a>
              <a href={portfolio.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-xl p-3 text-slate-500 transition hover:bg-white/5 hover:text-accent dark:text-slate-400">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {portfolio.availability.map(option => (
              <span key={option} className="rounded-full border border-slate-200 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500 dark:border-white/10 dark:text-slate-400">
                {option}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ y: visualY }}
          initial={{ opacity: 0, scale: 0.96, rotate: 1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <div className="terminal-card spotlight relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 p-1.5 shadow-2xl shadow-slate-950/10 backdrop-blur-xl dark:border-white/10 dark:bg-[#101722]/90 dark:shadow-black/40">
            <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-3 dark:border-white/10 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">{content.hero.panel.fileName}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {content.hero.panel.status}
              </span>
            </div>

            <div className="grid gap-6 p-5 sm:grid-cols-[1fr_auto] sm:p-7">
              <div className="font-mono text-[12px] leading-7 sm:text-[13px]">
                <p className="text-slate-400"><span className="text-[#b48ead]">export const</span> {content.hero.panel.identityLabel} = {'{'}</p>
                <p className="pl-5 text-slate-500"><span className="text-[#81a1c1]">{content.hero.panel.nameLabel}</span>: <span className="text-emerald-600 dark:text-[#a3be8c]">'{portfolio.name}'</span>,</p>
                <p className="pl-5 text-slate-500"><span className="text-[#81a1c1]">{content.hero.panel.roleLabel}</span>: <span className="text-emerald-600 dark:text-[#a3be8c]">'{portfolio.role}'</span>,</p>
                <p className="pl-5 text-slate-500"><span className="text-[#81a1c1]">{content.hero.panel.locationLabel}</span>: <span className="text-emerald-600 dark:text-[#a3be8c]">'{portfolio.location}'</span>,</p>
                <p className="pl-5 text-slate-500"><span className="text-[#81a1c1]">{content.hero.panel.focusLabel}</span>: [</p>
                {focusTechnologies.map(technology => (
                  <p key={technology} className="pl-10 text-emerald-600 dark:text-[#a3be8c]">'{technology}',</p>
                ))}
                <p className="pl-5 text-slate-500">],</p>
                <p className="text-slate-400">{'}'}</p>
              </div>

              <div className="flex items-end sm:justify-end">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-accent/20 bg-accent/[0.04] sm:h-28 sm:w-28">
                  <span className="absolute inset-2 rounded-full border border-dashed border-accent/30" />
                  <span className="absolute h-2 w-2 -translate-y-11 rounded-full bg-accent shadow-[0_0_16px_rgb(0_212_170/0.9)] sm:-translate-y-[3.25rem]" />
                  <span className="font-display text-xl font-bold tracking-tight text-slate-800 dark:text-white">{portfolio.username}</span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 border-t border-slate-200/80 px-5 py-4 dark:border-white/10 sm:grid-cols-2 sm:px-7">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <MapPin size={14} className="shrink-0 text-accent" /> {portfolio.location}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 sm:justify-end">
                <Clock3 size={14} className="shrink-0 text-accent" />
                <span className="font-mono"><LocalClock /> · {content.hero.panel.localTimeLabel}</span>
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="absolute -bottom-5 -right-4 -z-10 h-24 w-36 rounded-full bg-accent/25 blur-3xl" />
          <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-end">
            {focusTechnologies.map(technology => <span key={technology} className="tech-pill">{technology}</span>)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
