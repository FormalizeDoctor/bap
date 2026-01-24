import Link from 'next/link';
import styles from '../../styles/NavBar.module.scss';
import ThemeToggle from './ThemeToggle';

export default function NavActions({ theme, onToggleTheme, variant = 'desktop', primaryFirst = false }) {
  const containerClass = variant === 'panel' ? styles['nav__panel-actions'] : styles.nav__actions;
  const primaryLink = (
    <Link key="primary" href="/auth/sign-up" className={`${styles.nav__btn} ${styles['nav__btn--primary']}`}>
      Get started
    </Link>
  );
  const ghostLink = (
    <Link key="ghost" href="/contact" className={`${styles.nav__btn} ${styles['nav__btn--ghost']}`}>
      Talk to us
    </Link>
  );
  const actions = primaryFirst ? [primaryLink, ghostLink] : [ghostLink, primaryLink];

  return (
    <div className={containerClass}>
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      {actions}
    </div>
  );
}
