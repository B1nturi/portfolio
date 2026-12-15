import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { EASE } from '../../lib/motion';

interface TimelineProps {
  children: ReactNode;
}

/** A vertical line that draws itself as the visitor scrolls through the entries. */
export function Timeline({ children }: TimelineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative mt-8 pl-6">
      <span aria-hidden="true" className="absolute bottom-0 left-[6px] top-0 w-px bg-slate-200 dark:bg-white/10" />
      <motion.span aria-hidden="true" style={{ scaleY }} className="absolute bottom-0 left-[6px] top-0 w-px origin-top bg-gradient-to-b from-accent via-accent to-[#7F77DD] shadow-[0_0_12px_rgb(0_212_170/0.8)]" />
      <div className="space-y-8">{children}</div>
    </div>
  );
}

interface TimelineItemProps {
  icon: ReactNode;
  children: ReactNode;
  index?: number;
}

/** One entry: its dot pops in and its card folds down into place in 3D. */
export function TimelineItem({ icon, children, index = 0 }: TimelineItemProps) {
  return (
    <div className="relative" style={{ perspective: 900 }}>
      <motion.span
        aria-hidden="true"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ type: 'spring', stiffness: 420, damping: 18, delay: index * 0.15 }}
        className="absolute -left-6 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-accent bg-white shadow-[0_0_12px_rgb(0_212_170/0.6)] dark:bg-surface-dark"
      >
        {icon}
      </motion.span>
      <motion.article
        initial={{ opacity: 0, rotateX: -70 }}
        whileInView={{ opacity: 1, rotateX: 0 }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 0.9, ease: EASE, delay: index * 0.15 + 0.1 }}
        style={{ transformOrigin: 'top center' }}
        className="rounded-xl border border-slate-200/80 bg-white/60 p-4 dark:border-white/[0.07] dark:bg-white/[0.02]"
      >
        {children}
      </motion.article>
    </div>
  );
}
