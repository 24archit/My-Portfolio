import { useCallback, useSyncExternalStore } from 'react';

/** Tracks a CSS media query, e.g. '(max-width: 800px)'. */
export const useMediaQuery = (query) => {
  const subscribe = useCallback((notify) => {
    const mql = window.matchMedia(query);
    mql.addEventListener('change', notify);
    return () => mql.removeEventListener('change', notify);
  }, [query]);

  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches);
};

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');
