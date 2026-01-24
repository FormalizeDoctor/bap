import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';

export default function useRouteLoader({ delayMs = 180, onComplete } = {}) {
  const router = useRouter();
  const [isNavigating, setIsNavigating] = useState(false);
  const lastPath = useRef(router.asPath);

  useEffect(() => {
    const handleStart = (url) => {
      if (url !== lastPath.current) {
        setIsNavigating(true);
      }
    };

    const handleComplete = (url) => {
      if (onComplete) {
        onComplete(url);
      }
      lastPath.current = url;
      setTimeout(() => setIsNavigating(false), delayMs);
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
  }, [router.events, delayMs, onComplete]);

  return isNavigating;
}
