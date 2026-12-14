import { useState } from 'react';
import { ArrowDownToLine, Menu, Moon, Sun, X } from 'lucide-react';
import { CV_URL } from '../../data/portfolio';
import { useTheme } from '../../hooks/useTheme';

const links = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-surface-dark/80">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" onClick={closeMenu} className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white">
          JUBAYER<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(link => (
            <a key={link.href} href={link.href} className="text-sm text-slate-600 transition hover:text-accent dark:text-slate-300">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-accent hover:text-accent dark:border-white/10 dark:text-slate-300"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a
            href={CV_URL}
            download
            className="hidden items-center gap-2 rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-surface-dark transition hover:bg-accent-light sm:inline-flex"
          >
            <ArrowDownToLine size={14} />
            CV
          </a>
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(open => !open)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 dark:border-white/10 dark:text-slate-200 md:hidden"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-white/10 dark:bg-surface-dark md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {links.map(link => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5">
                {link.label}
              </a>
            ))}
            <a href={CV_URL} download onClick={closeMenu} className="mt-2 inline-flex items-center gap-2 rounded-lg bg-accent px-3 py-3 text-sm font-semibold text-surface-dark">
              <ArrowDownToLine size={15} /> Download CV
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
