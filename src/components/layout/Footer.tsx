import { ArrowUp } from 'lucide-react';
import { portfolio } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 px-4 py-6 dark:border-white/10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-mono text-[10px] text-slate-500">© {new Date().getFullYear()} {portfolio.name} · Dhaka, Bangladesh</p>
        <a href="#home" className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-500 transition hover:text-accent">
          Back to top <ArrowUp size={12} />
        </a>
      </div>
    </footer>
  );
}
