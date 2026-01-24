import { useEffect, useState } from 'react';

const parseColor = (value) => {
  if (!value) return null;
  const raw = value.trim();

  if (raw === 'transparent') return null;

  if (raw.startsWith('#')) {
    const hex = raw.slice(1);
    if (hex.length === 3) {
      const r = parseInt(hex[0] + hex[0], 16);
      const g = parseInt(hex[1] + hex[1], 16);
      const b = parseInt(hex[2] + hex[2], 16);
      return { r, g, b, a: 1 };
    }
    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return { r, g, b, a: 1 };
    }
  }

  const match = raw.match(/rgba?\(([^)]+)\)/i);
  if (!match) return null;

  const parts = match[1].split(',').map((part) => Number.parseFloat(part.trim()));
  if (parts.length < 3) return null;

  const [r, g, b, a = 1] = parts;
  if ([r, g, b, a].some((val) => Number.isNaN(val))) return null;

  if (a === 0) return null;
  return { r, g, b, a };
};

const colorDistance = (a, b) => {
  if (!a || !b) return Number.POSITIVE_INFINITY;
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
};

const getPrimaryColor = () => {
  const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary');
  return parseColor(primary);
};

const getOpaqueBackground = (element) => {
  let current = element;
  while (current && current !== document.documentElement) {
    const style = getComputedStyle(current);
    const color = parseColor(style.backgroundColor);
    if (color) return color;
    current = current.parentElement;
  }
  return null;
};

const findContrastFlag = (elements) => {
  for (const el of elements) {
    const flagged = el.closest?.('[data-nav-contrast]');
    if (flagged?.dataset?.navContrast) {
      return flagged.dataset.navContrast;
    }
  }
  return null;
};

export default function useLogoContrast(navRef, { threshold = 34 } = {}) {
  const [isOnPrimary, setIsOnPrimary] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const update = () => {
      const navEl = navRef?.current;
      if (!navEl) return;

      const logoEl = navEl.querySelector('[data-nav-logo]');
      if (!logoEl) return;

      const rect = logoEl.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const stack = document.elementsFromPoint(x, y);

      const flag = findContrastFlag(stack);
      if (flag === 'primary') {
        setIsOnPrimary(true);
        return;
      }
      if (flag === 'default') {
        setIsOnPrimary(false);
        return;
      }

      const target = stack.find((el) => !navEl.contains(el));
      if (!target) return;

      const background = getOpaqueBackground(target);
      const primary = getPrimaryColor();
      const nearPrimary = colorDistance(background, primary) <= threshold;
      setIsOnPrimary(nearPrimary);
    };

    let frame = null;
    const scheduleUpdate = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    const observer = new MutationObserver(scheduleUpdate);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      observer.disconnect();
    };
  }, [navRef, threshold]);

  return isOnPrimary;
}
