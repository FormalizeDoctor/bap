import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import styles from '../styles/NavBar.module.scss';

const links = [
  { href: '/', label: 'Home' },
  { href: '/bursaries', label: 'Bursaries' },
  { href: '/features', label: 'Features' },
  { href: '/contact', label: 'Contact' },
];

export default function NavBar() {
  const { asPath, pathname } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  const isActive = (href) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  // Apply theme attribute to <html> and persist
  const applyTheme = (value) => {
    const next = value === 'dark' ? 'dark' : 'light';
    setTheme(next);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', next);
      document.documentElement.style.colorScheme = next;
      localStorage.setItem('theme', next);
    }
  };

  useEffect(() => {
    // Close mobile sheet whenever the route/hash changes
    setIsOpen(false);
  }, [asPath]);

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('theme') : null;
    const prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(stored || (prefersDark ? 'dark' : 'light'));
  }, []);

  return (
    <nav className={`${styles.nav} ${isOpen ? styles['nav--open'] : ''}`} aria-label="Primary">
      <Link href="/" className={styles.nav__logo}>
        <span className={styles.nav__mark}>
          <span className={styles.nav__markText}>bap</span>
          <span className={styles.nav__markDot}>.</span>
        </span>
        <span className={styles.nav__subtitle}>Bursary application platform</span>
      </Link>

      <button
        type="button"
        className={styles.nav__toggle}
        aria-expanded={isOpen}
        aria-label="Toggle navigation"
        onClick={() => setIsOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={styles.nav__links}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`${styles.nav__link} ${isActive(link.href) ? styles['nav__link--active'] : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className={styles.nav__actions}>
        <button
          type="button"
          className={`${styles.nav__iconbtn} ${theme === 'dark' ? styles['nav__iconbtn--active'] : ''}`}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          onClick={() => applyTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          <span className={styles.nav__iconbtn__sun} />
          <span className={styles.nav__iconbtn__moon} />
        </button>
        <Link href="/contact" className={`${styles.nav__btn} ${styles['nav__btn--ghost']}`}>
          Talk to us
        </Link>
        <Link href="/auth/sign-up" className={`${styles.nav__btn} ${styles['nav__btn--primary']}`}>
          Get started
        </Link>
      </div>

      <div className={styles.nav__panel}>
        <div className={styles['nav__panel-links']}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.nav__link} ${isActive(link.href) ? styles['nav__link--active'] : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className={styles['nav__panel-actions']}>
          <button
            type="button"
            className={`${styles.nav__iconbtn} ${theme === 'dark' ? styles['nav__iconbtn--active'] : ''}`}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={() => applyTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <span className={styles.nav__iconbtn__sun} />
            <span className={styles.nav__iconbtn__moon} />
          </button>
          <Link href="/auth/sign-up" className={`${styles.nav__btn} ${styles['nav__btn--primary']}`}>
            Get started
          </Link>
          <Link href="/contact" className={`${styles.nav__btn} ${styles['nav__btn--ghost']}`}>
            Talk to us
          </Link>
        </div>
      </div>
    </nav>
  );
}
