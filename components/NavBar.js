import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import styles from '../styles/NavBar.module.scss';

const links = [
  { href: '#top', label: 'Home' },
  { href: '#features', label: 'Features' },
  { href: '#contact', label: 'Contact' },
];

export default function NavBar() {
  const { asPath } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const currentHash = asPath.includes('#') ? `#${asPath.split('#')[1]}` : '';

  const isActive = (href) => {
    if (href === '#top') {
      return currentHash === '#top' || currentHash === '' || asPath === '/';
    }
    return currentHash === href;
  };

  useEffect(() => {
    // Close mobile sheet whenever the route/hash changes
    setIsOpen(false);
  }, [asPath]);

  return (
    <nav className={`${styles.nav} ${isOpen ? styles['nav--open'] : ''}`} aria-label="Primary">
      <Link href="#top" className={styles.nav__logo}>
        <span className={styles.nav__mark}>bap</span>
        <span className={styles.nav__subtitle}>build, adapt, play</span>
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
        <Link href="#contact" className={`${styles.nav__btn} ${styles['nav__btn--ghost']}`}>
          Talk to us
        </Link>
        <Link href="#features" className={`${styles.nav__btn} ${styles['nav__btn--primary']}`}>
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
          <Link href="#features" className={`${styles.nav__btn} ${styles['nav__btn--primary']}`}>
            Get started
          </Link>
          <Link href="#contact" className={`${styles.nav__btn} ${styles['nav__btn--ghost']}`}>
            Talk to us
          </Link>
        </div>
      </div>
    </nav>
  );
}
