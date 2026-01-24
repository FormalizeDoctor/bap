import { useEffect } from 'react';
import 'normalize.css';
import '../styles/global.scss';
import ScrollManager from '../components/ScrollManager';

export default function MyApp({ Component, pageProps }) {
  useEffect(() => {
    const handler = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollable));
      const start = { r: 18, g: 18, b: 18 }; // #121212
      const end = { r: 32, g: 140, b: 143 }; // #208C8F
      const mix = (s, e) => Math.round(s + (e - s) * progress);
      const color = `rgb(${mix(start.r, end.r)}, ${mix(start.g, end.g)}, ${mix(start.b, end.b)})`;
      document.documentElement.style.setProperty('--bg-dynamic', color);
    };
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <ScrollManager />
      <Component {...pageProps} />
    </>
  );
}
