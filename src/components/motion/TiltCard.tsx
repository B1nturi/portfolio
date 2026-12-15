import { useRef, type ReactNode } from 'react';
import { usePointerEffects } from '../../lib/motion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  max?: number;
}

/**
 * Tilts toward the cursor in 3D. Children marked with .depth-1/2/3 lift off the card while it is tilted,
 * and a light reflection follows the pointer. Static on touch screens and with reduced motion.
 */
export function TiltCard({ children, className = '', max = 9 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = usePointerEffects();

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const card = ref.current;
    if (!card || !enabled) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    card.classList.add('is-tilting');
    card.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * max}deg) rotateY(${(x - 0.5) * max}deg)`;
    card.style.setProperty('--gx', `${x * 100}%`);
    card.style.setProperty('--gy', `${y * 100}%`);
  };

  const onLeave = () => {
    const card = ref.current;
    if (!card) return;
    card.classList.remove('is-tilting');
    card.style.transform = '';
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt-card ${className}`}>
      {children}
      {enabled && <span aria-hidden="true" className="tilt-glare" />}
    </div>
  );
}
