import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';
import { content } from '../../data/content';
import { portfolio } from '../../data/portfolio';
import { EASE, usePrefersReducedMotion } from '../../lib/motion';
import { Magnetic } from '../motion/Magnetic';
import { SceneBoundary } from '../three/SceneBoundary';

// three.js is large, so the scene loads in its own chunk after the text is already on screen.
const ParticleSphere = lazy(() => import('../three/ParticleSphere'));

const clockFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: portfolio.timezone,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

// Kept in its own component so the per-second tick re-renders only the clock, not the whole hero.
function LocalClock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span className="tabular-nums">{clockFormat.format(time)}</span>;
}

// The time zone's offset, e.g. "UTC+6", worked out from portfolio.timezone so it can't drift out of sync.
const utcOffset = (
  new Intl.DateTimeFormat('en-US', { timeZone: portfolio.timezone, timeZoneName: 'shortOffset' })
    .formatToParts(new Date())
    .find(part => part.type === 'timeZoneName')?.value ?? ''
).replace('GMT', 'UTC');

// Split the headline into words so each one can flip up on its own.
const toWords = (text: string, accent: boolean) => text.split(/\s+/).filter(Boolean).map(word => ({ text: word, accent }));
const headline = [...toWords(content.hero.headline.lead, false), ...toWords(content.hero.headline.accent, true)];

const container = { hidden: {}, shown: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } };
const word = {
  hidden: { opacity: 0, y: '0.55em', rotateX: -85 },
  shown: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.9, ease: EASE } },
};
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

const SphereFallback = () => (
  <div aria-hidden="true" className="absolute inset-[14%] rounded-full border border-accent/20 bg-[radial-gradient(circle,rgb(0_212_170/0.12),transparent_65%)]" />
);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [inView, setInView] = useState(true);
  // Start loading the 3D scene only after the headline animation has played, so parsing three.js
  // doesn't hold up the intro on slower phones.
  const [loadScene, setLoadScene] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadScene(true), 1300);
    return () => window.clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const sphereY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 140]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -60]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduced ? 1 : 0]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="home" aria-labelledby="hero-title" className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:min-h-[100svh] lg:pb-24 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10 py-6 lg:py-12">
          <motion.div {...fadeUp(0)} className="mb-7 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/5 px-3 py-1.5 font-mono text-[11px] text-emerald-600 backdrop-blur dark:text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            {content.hero.badge}
          </motion.div>

          <motion.p {...fadeUp(0.05)} className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            {portfolio.role}
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={container}
            initial="hidden"
            animate="shown"
            style={{ perspective: 800 }}
            className="max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl"
          >
            {headline.map(({ text, accent }, index) => (
              <motion.span
                key={`${text}-${index}`}
                variants={word}
                style={{ transformOrigin: '50% 100%' }}
                className={`inline-block ${accent ? 'text-accent' : ''}`}
              >
                {text}
                {index < headline.length - 1 && ' '}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p {...fadeUp(0.75)} className="mt-6 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
            {portfolio.bio}
          </motion.p>

          <motion.div {...fadeUp(0.9)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-surface-dark shadow-[0_0_40px_-8px_rgb(0_212_170/0.6)] transition hover:bg-accent-light">
                View Projects <ArrowUpRight size={16} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={portfolio.cvUrl} download className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white/60 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:border-accent hover:text-accent dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-100">
                <ArrowDownToLine size={16} /> Download CV
              </a>
            </Magnetic>
            <div className="ml-1 flex items-center gap-1">
              <a href={portfolio.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-lg p-2.5 text-slate-500 transition hover:text-accent dark:text-slate-400">
                <Github size={18} />
              </a>
              <a href={portfolio.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="rounded-lg p-2.5 text-slate-500 transition hover:text-accent dark:text-slate-400">
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div {...fadeUp(1)} className="mt-8 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {portfolio.availability.map(option => <span key={option}>{option}</span>)}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: sphereY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
          className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[460px] lg:max-w-[580px]"
        >
          <SceneBoundary fallback={<SphereFallback />}>
            <Suspense fallback={<SphereFallback />}>
              {loadScene ? (
                <motion.div className="absolute inset-0" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: EASE }}>
                  <ParticleSphere active={inView} reduced={reduced} />
                </motion.div>
              ) : (
                <SphereFallback />
              )}
            </Suspense>
          </SceneBoundary>

          <div className="absolute bottom-[6%] left-0 rounded-xl border border-slate-200/80 bg-white/70 px-4 py-3 shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] sm:left-[4%]">
            <p className="flex items-center gap-1.5 text-xs font-medium text-slate-800 dark:text-slate-100">
              <MapPin size={13} className="text-accent" /> {portfolio.location}
            </p>
            <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <LocalClock /> · {utcOffset}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
