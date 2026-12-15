import { ArrowUp } from 'lucide-react';
import { content } from '../../data/content';
import { portfolio } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-slate-200 px-4 pt-14 dark:border-white/10 sm:px-6">
      {/* Large signature whose letters ripple forward in 3D, one after another. */}
      <div aria-hidden="true" className="mx-auto max-w-6xl select-none text-center" style={{ perspective: 600 }}>
        <p
          className="font-display text-[22vw] font-bold leading-[0.8] tracking-[-0.06em] text-slate-200 dark:text-white/[0.06] sm:text-[16vw] lg:text-[13rem]"
          style={{ transform: 'rotateX(28deg)', transformStyle: 'preserve-3d' }}
        >
          {[...portfolio.signature].map((letter, index) => (
            <span key={index} className="wave-letter" style={{ animationDelay: `${index * 0.14}s` }}>
              {letter}
            </span>
          ))}
        </p>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-slate-200 py-6 dark:border-white/10 sm:flex-row">
        <p className="font-mono text-[11px] text-slate-500">© {new Date().getFullYear()} {portfolio.name}</p>
        <a href="#home" className="group inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500 transition hover:text-accent">
          {content.footer.backToTop} <ArrowUp size={12} className="transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
