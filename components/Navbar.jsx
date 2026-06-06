'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

import content from '@/data/content.json';
const links = content.global.navbar.links;
const brand = content.global.brand;
const cta = content.global.navbar.cta;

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
            <Image src={brand.logoUrl} alt={brand.logoAlt} width={60} height={60} />
          <span className={styles.brand}>{brand.name}<sup>{brand.sup}</sup></span>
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

        <Link href={cta.href} className={`btn-fire ${styles.cta}`}>{cta.label}</Link>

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
          <Link href={cta.href} className="btn-fire" style={{ marginTop: '1.5rem', display: 'block', textAlign: 'center' }} onClick={() => setMenuOpen(false)}>
            {cta.label}
          </Link>
        </div>
      </div>
      {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} />}
    </>
  );
}
