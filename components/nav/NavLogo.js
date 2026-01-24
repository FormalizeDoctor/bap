import Link from 'next/link';
import styles from '../../styles/NavBar.module.scss';

export default function NavLogo() {
  return (
    <Link href="/" className={styles.nav__logo}>
      <span className={styles.nav__mark} data-nav-logo>
        <span className={styles.nav__markText}>bap</span>
        <span className={styles.nav__markDot}>.</span>
      </span>
      <span className={styles.nav__subtitle}>Bursary application platform</span>
    </Link>
  );
}
