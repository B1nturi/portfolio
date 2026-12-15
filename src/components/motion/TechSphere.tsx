import { useEffect, useMemo, useRef } from 'react';
import { usePrefersReducedMotion } from '../../lib/motion';

interface TechSphereProps {
  items: string[];
  /** Sphere radius in pixels. */
  radius?: number;
}

/**
 * Technology names floating on a spinning 3D globe. The cursor steers the spin; labels at the back shrink and fade.
 * Purely decorative (aria-hidden): the same technologies are listed as text next to it.
 */
export function TechSphere({ items, radius = 120 }: TechSphereProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();

  const points = useMemo(
    () =>
      items.map((_, i) => {
        const y = 1 - (2 * (i + 0.5)) / items.length;
        const r = Math.sqrt(1 - y * y);
        const theta = i * 2.399963;
        return [Math.cos(theta) * r, y, Math.sin(theta) * r] as const;
      }),
    [items],
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let yaw = 0.4;
    let pitch = 0.25;
    const speed = { x: 0.0025, y: 0.004 };
    const target = { ...speed };
    let frame = 0;
    let running = false;

    const draw = () => {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      points.forEach(([x, y, z], i) => {
        const label = labelRefs.current[i];
        if (!label) return;
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const depth = (z2 + 1) / 2; // 0 = back, 1 = front
        label.style.transform = `translate(-50%, -50%) translate3d(${x1 * radius}px, ${y2 * radius}px, 0) scale(${0.65 + depth * 0.5})`;
        label.style.opacity = String(0.2 + depth * 0.8);
        label.style.zIndex = String(Math.round(depth * 100));
      });
    };

    const tick = () => {
      speed.x += (target.x - speed.x) * 0.05;
      speed.y += (target.y - speed.y) * 0.05;
      yaw += speed.y;
      pitch += speed.x;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      target.y = ((event.clientX - rect.left) / rect.width - 0.5) * 0.03;
      target.x = ((event.clientY - rect.top) / rect.height - 0.5) * -0.03;
    };
    const onLeave = () => {
      target.x = 0.0025;
      target.y = 0.004;
    };

    draw();
    if (reduced) return;

    // Only spin while the sphere is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        frame = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    observer.observe(stage);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, [points, radius, reduced]);

  return (
    <div ref={stageRef} aria-hidden="true" className="relative mx-auto h-[300px] w-full max-w-[320px] select-none">
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
      {items.map((item, i) => (
        <span
          key={item}
          ref={element => {
            labelRefs.current[i] = element;
          }}
          className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-md border border-accent/25 bg-white/80 px-2 py-1 font-mono text-[11px] text-emerald-700 will-change-transform dark:bg-surface-dark/70 dark:text-accent"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
