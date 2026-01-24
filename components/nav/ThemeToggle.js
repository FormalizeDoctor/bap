import styles from '../../styles/NavBar.module.scss';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className={`${styles.nav__iconbtn} ${isDark ? styles['nav__iconbtn--active'] : ''}`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      onClick={onToggle}
    >
      <span className={styles.nav__iconbtn__sun} />
      <span className={styles.nav__iconbtn__moon} />
    </button>
  );
}
