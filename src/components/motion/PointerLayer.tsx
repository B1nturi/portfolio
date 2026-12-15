import { useEffect, useRef } from 'react';
import { usePointerEffects } from '../../lib/motion';

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label';

/**
 * Site-wide pointer effects for mouse users:
 * - a soft glow behind the content that follows the cursor,
 * - a ring that trails the cursor and grows over links and buttons,
 * - the spotlight border on the hovered .spotlight card (sets --mx/--my relative to that card).
 * The native cursor is kept, so nothing about clicking changes.
 */
export function PointerLayer() {
  const enabled = usePointerEffects();
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 3 };
    const ring = { ...target };
    let hovering = false;
    let visible = false;
    let frame = 0;

    const tick = () => {
      const dx = target.x - ring.x;
      const dy = target.y - ring.y;
      const settled = Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25;

      if (settled) {
        ring.x = target.x;
        ring.y = target.y;
      } else {
        ring.x += dx * 0.2;
        ring.y += dy * 0.2;
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        const scale = hovering ? 2.4 : 1;
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      if (!settled && visible) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
      }
    };

    const scheduleTick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      const element = event.target instanceof Element ? event.target : null;
      hovering = element?.closest(INTERACTIVE) !== null;

      if (!visible) {
        visible = true;
        ring.x = target.x;
        ring.y = target.y;
        glowRef.current?.style.setProperty('opacity', '1');
        ringRef.current?.style.setProperty('opacity', '1');
      }

      // Only measure and update the spotlight card currently under the pointer.
      const card = element?.closest<HTMLElement>('.spotlight');
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }

      scheduleTick();
    };

    const onLeave = () => {
      visible = false;
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      glowRef.current?.style.setProperty('opacity', '0');
      ringRef.current?.style.setProperty('opacity', '0');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={glowRef} aria-hidden="true" className="pointer-glow" />
      <div ref={ringRef} aria-hidden="true" className="pointer-ring" />
    </>
  );
}
