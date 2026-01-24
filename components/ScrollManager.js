import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';

/**
 * Centralizes scroll restoration and shows a lightweight loader during navigation.
 * - Resets scroll to top (or hash target) after route transitions.
 * - Respects browser scrollRestoration while preventing jumpy default behaviour.
 */
export default function ScrollManager() {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const lastPath = useRef(router.asPath);

  // Ensure manual restoration so the app controls scroll positions.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Smoothly scroll to top or to a hash target.
  const runScroll = (asPath) => {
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
  };

  useEffect(() => {
    const handleStart = (url) => {
      // Only show loader if path is actually changing.
      if (url !== lastPath.current) {
        setIsNavigating(true);
      }
    };

    const handleComplete = (url) => {
      runScroll(url);
      lastPath.current = url;
      // Small timeout keeps loader visible just long enough to mask scroll
      setTimeout(() => setIsNavigating(false), 180);
    };

    const handleError = () => setIsNavigating(false);

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleError);

    return () => {
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleError);
    };
  }, [router.events]);

  return isNavigating ? (
    <div className="page-loader" aria-hidden="true">
      <div className="page-loader__bar" />
    </div>
  ) : null;
}
