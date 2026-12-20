import { useEffect, useState } from 'react';
import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

/**
 * Combines Framer Motion's reduced-motion check with a live media-query listener
 * so every ambient CSS and Framer animation respects user accessibility settings.
 */
export function useReducedMotion() {
  const framerPrefersReduced = useFramerReducedMotion();
  const [mediaPrefersReduced, setMediaPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setMediaPrefersReduced(mediaQuery.matches);

    const handleChange = (event) => {
      setMediaPrefersReduced(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return Boolean(framerPrefersReduced || mediaPrefersReduced);
}

export default useReducedMotion;
