import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { portfolio } from '../../data/portfolio';

export function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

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
    <section id="contact" aria-labelledby="contact-title" className="border-t border-slate-200/80 bg-slate-50/70 px-4 py-16 dark:border-white/5 dark:bg-white/[0.015] sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow">// contact</p>
            <h2 id="contact-title" className="section-title mt-3">Let’s build something that matters.</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-400">
              Open to Software Engineer opportunities in Dhaka and remote teams. Reach out directly by email or connect with me online.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <article className="bento-card flex flex-col justify-between p-5 sm:col-span-2 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent"><Mail size={18} /></span>
                <div>
                  <p className="eyebrow">Email</p>
                  <a href={`mailto:${portfolio.email}`} className="mt-1 block text-sm font-semibold text-slate-900 hover:text-accent dark:text-white">{portfolio.email}</a>
                </div>
              </div>
              <div className="mt-4 sm:mt-0">
                <div className="flex flex-wrap gap-2">
                  <a href={`mailto:${portfolio.email}`} className="rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-surface-dark transition hover:bg-accent-light">Send email</a>
                  <button type="button" onClick={copyEmail} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-accent hover:text-accent dark:border-white/15 dark:text-slate-200">
                    {copyState === 'copied' ? <Check size={13} /> : <Copy size={13} />}
                    {copyState === 'copied' ? 'Copied' : 'Copy email'}
                  </button>
                </div>
                {copyState === 'error' && <p role="status" className="mt-2 text-xs text-rose-500">Clipboard access failed. Select and copy the email address above.</p>}
              </div>
            </article>

            <a href={portfolio.links.linkedin} target="_blank" rel="noopener noreferrer" className="bento-card flex items-center justify-between p-5 transition hover:border-accent/50">
              <span className="flex items-center gap-3"><Linkedin size={18} className="text-accent" /><span><span className="block text-xs text-slate-500">Connect on</span><span className="text-sm font-semibold text-slate-900 dark:text-white">LinkedIn</span></span></span>
              <span aria-hidden="true" className="text-slate-400">↗</span>
            </a>
            <a href={portfolio.links.github} target="_blank" rel="noopener noreferrer" className="bento-card flex items-center justify-between p-5 transition hover:border-accent/50">
              <span className="flex items-center gap-3"><Github size={18} className="text-accent" /><span><span className="block text-xs text-slate-500">Explore code on</span><span className="text-sm font-semibold text-slate-900 dark:text-white">GitHub</span></span></span>
              <span aria-hidden="true" className="text-slate-400">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
