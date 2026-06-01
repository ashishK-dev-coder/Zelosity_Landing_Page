'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/classes', label: 'Classes' },
  { href: '/programs', label: 'Programs' },
  { href: '/healing', label: 'Healing' },
  { href: '/team', label: 'Team' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <Link href="/" className={styles.logo}>
          <svg viewBox="0 0 80 80" fill="none" width="40" height="40">
            <ellipse cx="18" cy="44" rx="14" ry="28" transform="rotate(-48 18 44)" fill="#E87820" opacity=".85"/>
            <ellipse cx="32" cy="33" rx="13" ry="30" transform="rotate(-26 32 33)" fill="#D94040" opacity=".9"/>
            <ellipse cx="40" cy="29" rx="13" ry="32" fill="#D94040" opacity=".95"/>
            <ellipse cx="48" cy="33" rx="13" ry="30" transform="rotate(26 48 33)" fill="#8B3FC0" opacity=".9"/>
            <ellipse cx="62" cy="44" rx="14" ry="28" transform="rotate(48 62 44)" fill="#8B3FC0" opacity=".85"/>
            <circle cx="40" cy="52" r="9" fill="#F0C020"/>
            <circle cx="40" cy="43" r="5" fill="#F0C020"/>
          </svg>
          <span className={styles.brand}>ZELOSITY<sup>®</sup></span>
        </Link>

        <ul className={styles.links}>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`${styles.link} ${pathname === l.href ? styles.active : ''}`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/contact#book-session" className={`btn-fire ${styles.cta}`}>Book a Session</Link>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={`${styles.hbar} ${menuOpen ? styles.open : ''}`} />
          <span className={`${styles.hbar} ${menuOpen ? styles.open : ''}`} />
          <span className={`${styles.hbar} ${menuOpen ? styles.open : ''}`} />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`}>
        <div className={styles.drawerInner}>
          <ul className={styles.drawerLinks}>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`${styles.drawerLink} ${pathname === l.href ? styles.drawerActive : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact#book-session" className="btn-fire" style={{ marginTop: '1.5rem', display: 'block', textAlign: 'center' }} onClick={() => setMenuOpen(false)}>
            Book a Session
          </Link>
        </div>
      </div>
      {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} />}
    </>
  );
}
