import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { EASE } from '../../lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "rise" slides up and tilts back into place; "fold" swings down from the top edge like a card folding open. */
  variant?: 'rise' | 'fold';
}

const variants = {
  rise: { hidden: { opacity: 0, y: 28, rotateX: -10 }, shown: { opacity: 1, y: 0, rotateX: 0 } },
  fold: { hidden: { opacity: 0, rotateX: -75 }, shown: { opacity: 1, rotateX: 0 } },
};

/** Fades a block into place the first time it scrolls into view. Reduced motion is handled by MotionConfig in App. */
export function Reveal({ children, className, delay = 0, variant = 'rise' }: RevealProps) {
  return (
    <motion.div
      className={className}
      style={{ transformOrigin: variant === 'fold' ? 'top center' : 'center bottom', transformPerspective: 900 }}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      variants={variants[variant]}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
