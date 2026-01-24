import styles from '../../styles/NavBar.module.scss';

export default function NavToggle({ isOpen, onToggle }) {
  return (
    <button
      type="button"
      className={styles.nav__toggle}
      aria-expanded={isOpen}
      aria-label="Toggle navigation"
      onClick={onToggle}
    >
      <span />
      <span />
      <span />
    </button>
  );
}
