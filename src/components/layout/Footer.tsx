import { ArrowUp, Github, Linkedin, Facebook, Instagram, Terminal } from 'lucide-react';
import { socialLinks } from '../../data';

export function Footer() {
  return (
    <footer className="bg-surface-dark-2 dark:bg-surface-dark border-t border-surface-dark-3/50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Terminal size={16} className="text-surface-dark" />
            </div>
            <span className="font-display font-bold text-white">
              B1<span className="text-accent">nturi</span>
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {[
              { href: socialLinks.github, icon: Github, label: 'GitHub' },
              { href: socialLinks.linkedin, icon: Linkedin, label: 'LinkedIn' },
              { href: socialLinks.facebook, icon: Facebook, label: 'Facebook' },
              { href: socialLinks.instagram, icon: Instagram, label: 'Instagram' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-xl border border-surface-dark-3 text-slate-400 hover:text-accent hover:border-accent/30 transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Back to Top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-accent transition-colors group"
          >
            <span>Back to top</span>
            <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-surface-dark-3/50 text-center">
          <p className="text-sm text-slate-500 font-body">
            © {new Date().getFullYear()} Jubayer Alam Likhon. Built with React + Vite + ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
