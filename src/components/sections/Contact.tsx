import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, RotateCw } from 'lucide-react';
import { content } from '../../data/content';
import { portfolio } from '../../data/portfolio';
import { Magnetic } from '../motion/Magnetic';
import { Reveal } from '../motion/Reveal';
import { TiltCard } from '../motion/TiltCard';

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [flipped, setFlipped] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('error');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-slate-200/80 bg-slate-50/60 px-4 py-16 dark:border-white/5 dark:bg-white/[0.012] sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <Reveal>
            <p className="eyebrow">{content.contact.eyebrow}</p>
            <h2 id="contact-title" className="section-title mt-3">{content.contact.title}</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
              {content.contact.intro}
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Flips on hover, on keyboard focus inside it, or with the flip button (for touch screens). */}
            <Reveal className="sm:col-span-2" delay={0.1}>
              <div
                className={`flip-card group h-[200px] ${flipped ? 'is-flipped' : ''}`}
                onMouseEnter={() => setFlipped(true)}
                onMouseLeave={() => setFlipped(false)}
                onFocus={() => setFlipped(true)}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFlipped(false);
                }}
              >
                <div className="flip-inner">
                  <div className="flip-face bento-card flex flex-col justify-between overflow-hidden bg-gradient-to-br from-accent/10 via-transparent to-[#7F77DD]/15 p-6">
                    <div className="flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent"><Mail size={20} /></span>
                      <button
                        type="button"
                        onClick={() => setFlipped(true)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono text-[10px] text-slate-600 dark:border-white/15 dark:text-slate-300"
                      >
                        <RotateCw size={12} /> Flip for options
                      </button>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{content.contact.cardTitle}</p>
                      <p className="mt-1 break-all font-mono text-sm text-accent">{portfolio.email}</p>
                    </div>
                  </div>

                  <div className="flip-face flip-back bento-card flex flex-col justify-between bg-accent/[0.06] p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="eyebrow">Email</p>
                        <a href={`mailto:${portfolio.email}`} className="mt-1 block break-all text-sm font-semibold text-slate-900 hover:text-accent dark:text-white">{portfolio.email}</a>
                      </div>
                      <button type="button" onClick={() => setFlipped(false)} aria-label="Flip back" className="rounded-lg p-1.5 text-slate-500 hover:text-accent">
                        <RotateCw size={14} />
                      </button>
                    </div>
                    <div>
                      <div className="flex flex-wrap gap-2">
                        <Magnetic strength={0.25}>
                          <a href={`mailto:${portfolio.email}`} className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-surface-dark transition hover:bg-accent-light">
                            <Mail size={13} /> Send email
                          </a>
                        </Magnetic>
                        <button type="button" onClick={copyEmail} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-accent hover:text-accent dark:border-white/15 dark:text-slate-200">
                          {copyState === 'copied' ? <Check size={13} /> : <Copy size={13} />}
                          {copyState === 'copied' ? 'Copied' : 'Copy email'}
                        </button>
                      </div>
                      {copyState === 'error' && <p role="status" className="mt-2 text-xs text-rose-500">Clipboard access failed. Select and copy the email address above.</p>}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <TiltCard className="h-full rounded-2xl" max={12}>
                <a href={portfolio.links.linkedin} target="_blank" rel="noopener noreferrer" className="preserve-3d bento-card spotlight flex h-full items-center justify-between p-5 transition hover:border-accent/50">
                  <span className="depth-2 flex items-center gap-3"><Linkedin size={18} className="text-accent" /><span><span className="block text-xs text-slate-500">Connect on</span><span className="text-sm font-semibold text-slate-900 dark:text-white">LinkedIn</span></span></span>
                  <ArrowUpRight aria-hidden="true" size={16} className="depth-3 text-slate-400" />
                </a>
              </TiltCard>
            </Reveal>
            <Reveal delay={0.3}>
              <TiltCard className="h-full rounded-2xl" max={12}>
                <a href={portfolio.links.github} target="_blank" rel="noopener noreferrer" className="preserve-3d bento-card spotlight flex h-full items-center justify-between p-5 transition hover:border-accent/50">
                  <span className="depth-2 flex items-center gap-3"><Github size={18} className="text-accent" /><span><span className="block text-xs text-slate-500">Explore code on</span><span className="text-sm font-semibold text-slate-900 dark:text-white">GitHub</span></span></span>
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
