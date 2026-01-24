import { useCallback, useEffect } from 'react';

export default function useScrollRestoration() {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  return useCallback((asPath) => {
    if (typeof window === 'undefined') {
      return;
    }

    const hash = asPath.split('#')[1];
    if (hash) {
      // Wait one frame so DOM for the target exists.
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
}
