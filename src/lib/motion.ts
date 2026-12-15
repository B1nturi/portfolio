import { useEffect, useState } from 'react';

/** One easing curve for every reveal, so all motion on the site feels like one system. */
export const EASE = [0.2, 0.8, 0.2, 1] as const;

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia?.(query).matches === true);

  useEffect(() => {
    if (!window.matchMedia) return;
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export const usePrefersReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

/** True for a mouse or trackpad. Cursor effects (tilt, magnetic, glow) only run when this is true. */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)');

/** Pointer effects run only with a fine pointer and when the visitor hasn't asked for reduced motion. */
export function usePointerEffects() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  return fine && !reduced;
}
