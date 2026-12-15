import { useEffect, useRef, type ReactNode } from 'react';
import { usePointerEffects } from '../../lib/motion';

interface MagneticProps {
  children: ReactNode;
  /** How far the element follows the cursor, as a share of the cursor's distance from its centre. */
  strength?: number;
  /** Distance in pixels from the element's edge at which the pull starts. */
  radius?: number;
}

/** Pulls its child toward the cursor when the cursor comes close. Does nothing on touch or with reduced motion. */
export function Magnetic({ children, strength = 0.3, radius = 70 }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const enabled = usePointerEffects();

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;

    let frame = 0;
    let listening = false;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const near = Math.abs(dx) < rect.width / 2 + radius && Math.abs(dy) < rect.height / 2 + radius;
        element.style.transform = near ? `translate(${dx * strength}px, ${dy * strength}px)` : '';
      });
    };

    const start = () => {
      if (listening) return;
      listening = true;
      window.addEventListener('pointermove', onMove, { passive: true });
    };

    const stop = () => {
      if (!listening) return;
      listening = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      element.style.transform = '';
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { rootMargin: `${radius}px` },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [enabled, radius, strength]);

  return <span ref={ref} className="inline-flex transition-transform duration-200 ease-out">{children}</span>;
}
