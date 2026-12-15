import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { ArrowDownToLine, Menu, Moon, Sun, X } from 'lucide-react';
import { content } from '../../data/content';
import { portfolio } from '../../data/portfolio';
import { useTheme } from '../../hooks/useTheme';
import { resolveAssetUrl } from '../../lib/assets';
import { EASE } from '../../lib/motion';

const cvHref = resolveAssetUrl(portfolio.cvUrl);
const sectionIds = content.nav.map(link => link.href.replace(/^#/, ''));

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  useMotionValueEvent(scrollY, 'change', value => setScrolled(value > 40));

  // The open mobile menu needs a solid background even at the top of the page.
  const solid = scrolled || menuOpen;
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (sections.length === 0) return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let bestId = '';
        let bestRatio = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setActiveSection(bestId);
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-accent via-accent-light to-[#7F77DD]" />

      {/* Full-width bar at the top of the page; shrinks into a floating glass pill once the visitor scrolls. */}
      <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-500 sm:px-4" style={{ paddingTop: solid ? 12 : 0 }}>
        <div
          className={`mx-auto border backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
            solid
              ? 'max-w-3xl rounded-2xl border-slate-200/80 bg-white/75 shadow-[0_10px_40px_-12px_rgb(0_0_0/0.25)] dark:border-white/10 dark:bg-surface-dark/70'
              : 'max-w-6xl rounded-none border-transparent bg-transparent'
          }`}
        >
          <div className={`flex items-center justify-between px-4 transition-all duration-500 sm:px-5 ${scrolled ? 'h-14' : 'h-[4.5rem]'}`}>
            <a href="#home" onClick={closeMenu} className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              {portfolio.logo}<span className="text-accent">.</span>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {content.nav.map(link => {
                const isActive = activeSection === link.href.replace(/^#/, '');
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`rounded-lg px-3 py-2 text-sm transition hover:bg-slate-900/5 hover:text-accent dark:hover:bg-white/5 ${
                      isActive ? 'font-medium text-accent' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggle}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-accent hover:text-accent dark:border-white/10 dark:text-slate-300"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="block"
                  >
                    {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                  </motion.span>
                </AnimatePresence>
              </button>
              {cvHref && (
                <a
                  href={cvHref}
                  download
                  className="hidden items-center gap-2 rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-surface-dark transition hover:bg-accent-light sm:inline-flex"
                >
                  <ArrowDownToLine size={14} />
                  {content.navCvLabel}
                </a>
              )}
              <button
                ref={menuButtonRef}
                type="button"
                aria-controls="mobile-menu"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(open => !open)}
                className="rounded-lg border border-slate-200 p-2 text-slate-700 dark:border-white/10 dark:text-slate-200 md:hidden"
              >
                {menuOpen ? <X size={17} /> : <Menu size={17} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="mobile-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="overflow-hidden md:hidden"
              >
                <div className="flex flex-col gap-1 border-t border-slate-200 px-3 py-3 dark:border-white/10">
                  {content.nav.map((link, index) => {
                    const isActive = activeSection === link.href.replace(/^#/, '');
                    return (
                      <motion.a
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={isActive ? 'location' : undefined}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * index + 0.05, ease: EASE }}
                        className={`rounded-lg px-3 py-3 text-sm hover:bg-slate-100 dark:hover:bg-white/5 ${
                          isActive ? 'font-medium text-accent' : 'text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {link.label}
                      </motion.a>
                    );
                  })}
                  {cvHref && (
                    <a href={cvHref} download onClick={closeMenu} className="mt-2 inline-flex items-center gap-2 rounded-lg bg-accent px-3 py-3 text-sm font-semibold text-surface-dark">
                      <ArrowDownToLine size={15} /> {content.hero.actions.cv}
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </>
  );
}
