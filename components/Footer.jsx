import Link from 'next/link';
import content from '@/data/content.json';

export default function Footer() {
  const footerData = content.global.footer;
  const brand = content.global.brand;

  return (
    <footer className="site-footer">
      <div>
        <div className="f-brand">{brand.name}<sup style={{ fontSize: '9px', color: '#444' }}>{brand.sup}</sup></div>
        <div className="f-sub">{footerData.subtitle}</div>
      </div>
      <div className="f-links">
        {footerData.links.map((l) => (
          <Link key={l.href} href={l.href}>{l.label}</Link>
        ))}
      </div>
      <div className="f-copy">{footerData.copyright}</div>
    </footer>
  );
}
