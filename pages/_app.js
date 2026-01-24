import { useEffect } from 'react';
import 'normalize.css';
import '../styles/global.scss';
import ScrollManager from '../components/ScrollManager';

export default function MyApp({ Component, pageProps }) {
  useEffect(() => {
    const handler = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollable));
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const start = isDark ? { r: 18, g: 18, b: 18 } : { r: 246, g: 248, b: 248 };
      const end = isDark ? { r: 32, g: 140, b: 143 } : { r: 214, g: 241, b: 241 };
      const mix = (s, e) => Math.round(s + (e - s) * progress);
      const color = `rgb(${mix(start.r, end.r)}, ${mix(start.g, end.g)}, ${mix(start.b, end.b)})`;
      document.documentElement.style.setProperty('--bg-dynamic', color);
    };
    handler();

    const observer = new MutationObserver(() => {
      handler();
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    window.addEventListener('scroll', handler, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handler);
    };
  }, []);

  return (
    <>
      <ScrollManager />
      <Component {...pageProps} />
    </>
  );
}
