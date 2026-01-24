import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

// Resolve the initial theme from storage and system preference.
const resolveTheme = () => {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }

  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

// Keep the document theme and storage in sync.
const applyTheme = (nextTheme) => {
  if (typeof document === 'undefined') {
    return;
  }

  document.documentElement.setAttribute('data-theme', nextTheme);
  document.documentElement.style.colorScheme = nextTheme;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  }
};

export default function useTheme() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const initial = resolveTheme();
    setTheme(initial);
    applyTheme(initial);
  }, []);

  const setThemeValue = useCallback((value) => {
    const next = value === 'dark' ? 'dark' : 'light';
    setTheme(next);
    applyTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      return next;
    });
  }, []);

  return { theme, setTheme: setThemeValue, toggleTheme };
}
