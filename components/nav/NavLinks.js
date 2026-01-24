import Link from 'next/link';
import styles from '../../styles/NavBar.module.scss';
import { NAV_LINKS } from './constants';

const isActive = (href, pathname) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

export default function NavLinks({ pathname, className }) {
  return (
    <div className={className}>
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`${styles.nav__link} ${isActive(link.href, pathname) ? styles['nav__link--active'] : ''}`}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
