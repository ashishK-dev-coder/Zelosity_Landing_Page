import Link from 'next/link';

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/classes', label: 'Classes' },
  { href: '/programs', label: 'Programs' },
  { href: '/healing', label: 'Healing' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <div className="f-brand">ZELOSITY<sup style={{ fontSize: '9px', color: '#444' }}>®</sup></div>
        <div className="f-sub">The Future of Wellness · Pitampura, Delhi</div>
      </div>
      <div className="f-links">
        {footerLinks.map((l) => (
          <Link key={l.href} href={l.href}>{l.label}</Link>
        ))}
      </div>
      <div className="f-copy">© 2025 Zelosity by Apurva Saxena</div>
    </footer>
  );
}
