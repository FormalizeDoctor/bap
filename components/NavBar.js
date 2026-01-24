import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import styles from '../styles/NavBar.module.scss';
import useLogoContrast from '../hooks/useLogoContrast';
import useTheme from '../hooks/useTheme';
import NavActions from './nav/NavActions';
import NavLinks from './nav/NavLinks';
import NavLogo from './nav/NavLogo';
import NavToggle from './nav/NavToggle';

export default function NavBar() {
  const { asPath, pathname } = useRouter();
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isLogoOnPrimary = useLogoContrast(navRef);

  useEffect(() => {
    // Close mobile sheet whenever the route/hash changes
    setIsOpen(false);
  }, [asPath]);

  return (
    <nav
      ref={navRef}
      className={`${styles.nav} ${isOpen ? styles['nav--open'] : ''} ${
        isLogoOnPrimary ? styles['nav--logo-contrast'] : ''
      }`}
      aria-label="Primary"
    >
      <NavLogo />
      <NavToggle isOpen={isOpen} onToggle={() => setIsOpen((v) => !v)} />
      <NavLinks pathname={pathname} className={styles.nav__links} />
      <NavActions theme={theme} onToggleTheme={toggleTheme} />

      <div className={styles.nav__panel}>
        <NavLinks pathname={pathname} className={styles['nav__panel-links']} />
        <NavActions theme={theme} onToggleTheme={toggleTheme} variant="panel" primaryFirst />
      </div>
    </nav>
  );
}
