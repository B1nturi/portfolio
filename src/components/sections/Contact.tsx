import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { content } from '../../data/content';
import { portfolio } from '../../data/portfolio';
import { Magnetic } from '../motion/Magnetic';
import { Reveal } from '../motion/Reveal';
import { TiltCard } from '../motion/TiltCard';

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyEmail = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopyState('copied');
      timerRef.current = window.setTimeout(() => {
        setCopyState('idle');
        timerRef.current = null;
      }, 2000);
    } catch {
      setCopyState('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-slate-200/80 bg-slate-50/60 px-4 py-16 dark:border-white/5 dark:bg-white/[0.012] sm:px-6 sm:py-24">
      <div aria-hidden="true" className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-accent/10 blur-[100px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">{content.contact.eyebrow}</p>
            <h2 id="contact-title" className="section-title mt-3">{content.contact.title}</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
              {content.contact.intro}
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal className="sm:col-span-2" delay={0.1}>
              <div className="bento-card spotlight relative overflow-hidden p-6 sm:p-8">
                <div aria-hidden="true" className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-accent/15" />
                <div aria-hidden="true" className="absolute -right-2 -top-6 h-36 w-36 rounded-full border border-dashed border-accent/20" />
                <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                  <div className="min-w-0">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <Mail size={20} />
                    </span>
                    <p className="eyebrow mt-6">{content.contact.emailLabel}</p>
                    <h3 className="mt-2 break-all font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                      {portfolio.email}
                    </h3>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <Magnetic strength={0.25}>
                      <a href={`mailto:${portfolio.email}`} className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-3 text-xs font-semibold text-surface-dark transition hover:bg-accent-light">
                        <Mail size={14} /> {content.contact.sendEmailAction}
                      </a>
                    </Magnetic>
                    <button type="button" onClick={copyEmail} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-4 py-3 text-xs font-semibold text-slate-700 transition hover:border-accent hover:text-accent dark:border-white/15 dark:bg-white/[0.03] dark:text-slate-200">
                      {copyState === 'copied' ? <Check size={14} /> : <Copy size={14} />}
                      {copyState === 'copied' ? content.contact.copiedLabel : content.contact.copyEmailAction}
                    </button>
                  </div>
                </div>
                <div aria-live="polite" role="status">
                  {copyState === 'copied' && (
                    <span className="sr-only">Email address copied to clipboard.</span>
                  )}
                  {copyState === 'error' && (
                    <p className="relative mt-4 text-xs text-rose-500">{content.contact.copyFailure}</p>
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <TiltCard className="h-full rounded-2xl" max={12}>
                <a href={portfolio.links.linkedin} target="_blank" rel="noopener noreferrer" className="preserve-3d bento-card spotlight flex h-full items-center justify-between p-5 transition hover:border-accent/50">
                  <span className="depth-2 flex items-center gap-3"><Linkedin size={18} className="text-accent" /><span><span className="block text-xs text-slate-500">{content.contact.linkedinCaption}</span><span className="text-sm font-semibold text-slate-900 dark:text-white">{content.contact.linkedinLabel}</span></span></span>
                  <ArrowUpRight aria-hidden="true" size={16} className="depth-3 text-slate-400" />
                </a>
              </TiltCard>
            </Reveal>
            <Reveal delay={0.3}>
              <TiltCard className="h-full rounded-2xl" max={12}>
                <a href={portfolio.links.github} target="_blank" rel="noopener noreferrer" className="preserve-3d bento-card spotlight flex h-full items-center justify-between p-5 transition hover:border-accent/50">
                  <span className="depth-2 flex items-center gap-3"><Github size={18} className="text-accent" /><span><span className="block text-xs text-slate-500">{content.contact.githubCaption}</span><span className="text-sm font-semibold text-slate-900 dark:text-white">{content.contact.githubLabel}</span></span></span>
                  <ArrowUpRight aria-hidden="true" size={16} className="depth-3 text-slate-400" />
                </a>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
