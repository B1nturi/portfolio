import { MapPin, Calendar, Code2, Zap } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import type { GitHubUser } from '../../types';

interface AboutProps {
  user: GitHubUser | null;
}

const INTERESTS = [
  '🚀 DevOps & CI/CD',
  '📱 Android Development',
  '🧠 Machine Learning',
  '🌐 Full-Stack Web',
  '⚙️ System Design',
  '🔐 Cybersecurity Basics',
];

export function About({ user }: AboutProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24 bg-surface-light-2 dark:bg-surface-dark-2">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Section header */}
          <div className="mb-16 text-center">
            <p className="font-mono text-accent text-sm mb-3">// about me</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-surface-dark dark:text-white">
              Who I Am
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — bio */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-3/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Code2 size={20} className="text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-surface-dark dark:text-white">Professional Summary</h3>
                </div>
                <p className="font-body text-slate-600 dark:text-slate-400 leading-relaxed">
                  I'm <strong className="text-surface-dark dark:text-white">Jubayer Alam Likhon</strong>, a passionate software developer from Bangladesh 
                  currently pursuing my BSc in Computer Science at BRAC University. I specialize in 
                  building reliable software, from Android apps to full-stack web applications, with a 
                  growing focus on DevOps practices and automation.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-3/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Zap size={20} className="text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-surface-dark dark:text-white">What Drives Me</h3>
                </div>
                <p className="font-body text-slate-600 dark:text-slate-400 leading-relaxed">
                  I'm passionate about learning new technologies and turning ideas into real, working software. 
                  Whether it's diving into machine learning algorithms for university projects or building 
                  intuitive Android apps, I love the challenge of solving problems with code.
                </p>
              </div>

              {/* Meta info */}
              <div className="flex flex-wrap gap-4">
                {user?.location && (
                  <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <MapPin size={14} className="text-accent" />
                    <span>{user.location || 'Bangladesh'}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <Calendar size={14} className="text-accent" />
                  <span>Member since {user?.created_at ? new Date(user.created_at).getFullYear() : '2022'}</span>
                </div>
              </div>
            </div>

            {/* Right — interests */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-3/30">
                <h3 className="font-display font-bold text-lg text-surface-dark dark:text-white mb-5">Interests & Focus Areas</h3>
                <div className="grid grid-cols-2 gap-3">
                  {INTERESTS.map(interest => (
                    <div
                      key={interest}
                      className="p-3 rounded-xl bg-surface-light-2 dark:bg-surface-dark-2 border border-surface-light-3 dark:border-surface-dark-3 text-sm font-body text-slate-700 dark:text-slate-300 hover:border-accent/40 hover:text-accent transition-all cursor-default"
                    >
                      {interest}
                    </div>
                  ))}
                </div>
              </div>

              {/* Quote */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
                <p className="font-mono text-sm text-accent/80 mb-1">// motto</p>
                <p className="font-display font-semibold text-surface-dark dark:text-white text-lg italic">
                  "Always eager to learn and explore new technologies."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
