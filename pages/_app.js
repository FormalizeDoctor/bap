import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/router';

function ScrollToTopController() {
  const router = useRouter();

  // Keep the scroll function in state so it stays stable and can be reused.
  const [scrollToTop] = useState(
    () => () => window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  const runScroll = useCallback(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    // Double RAF ensures we scroll after Next finishes layout for the new route/hash.
    requestAnimationFrame(() => requestAnimationFrame(scrollToTop));
  }, [scrollToTop]);

  // Initial mount
  useEffect(() => {
    runScroll();
  }, [runScroll]);

  // Fire on route changes and hash changes (e.g., #top, #features)
  useEffect(() => {
    const handleComplete = () => runScroll();

    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('hashChangeComplete', handleComplete);

    return () => {
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('hashChangeComplete', handleComplete);
    };
  }, [router.events, runScroll]);

  return null;
}

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <ScrollToTopController />
      <Component {...pageProps} />
    </>
  );
}
