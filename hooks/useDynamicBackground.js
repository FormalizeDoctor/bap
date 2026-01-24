import { useEffect } from 'react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const mix = (start, end, progress) => Math.round(start + (end - start) * progress);

const palettes = {
  light: {
    start: { r: 246, g: 248, b: 248 },
    end: { r: 214, g: 241, b: 241 },
  },
  dark: {
    start: { r: 18, g: 18, b: 18 },
    end: { r: 32, g: 140, b: 143 },
  },
};

export default function useDynamicBackground() {
  useEffect(() => {
    // Blend background color based on scroll progress and current theme.
    const updateBackground = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = clamp(window.scrollY / scrollable, 0, 1);
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const palette = isDark ? palettes.dark : palettes.light;
      const color = `rgb(${mix(palette.start.r, palette.end.r, progress)}, ${mix(
        palette.start.g,
        palette.end.g,
        progress
      )}, ${mix(palette.start.b, palette.end.b, progress)})`;

      document.documentElement.style.setProperty('--bg-dynamic', color);
    };

    updateBackground();

    const observer = new MutationObserver(updateBackground);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    window.addEventListener('scroll', updateBackground, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateBackground);
    };
  }, []);
}
