import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './team.module.css';
import contentData from '@/data/content.json';

const content = contentData.team;

export const metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
};

export default function Team() {
  return (
    <>
      <Navbar />
      <PageHero
        label={content.hero.label}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
      />

      {/* FOUNDER SPOTLIGHT */}
      <section className={styles.founderSpot}>
        <div className={styles.fsAvatarWrap}>
          <div className={styles.fsAvatarRing}>
            <div className={styles.fsAvatarInner}>
              <Image
                src={content.founder.image}
                alt={content.founder.name}
                fill
                sizes="(max-width: 480px) 200px, (max-width: 900px) 220px, 240px"
                className={styles.fsAvatarImg}
                priority
              />
            </div>
            <div className={styles.fsBadge}>
              <div className={styles.fsBadgeVal}>{content.founder.badgeVal}</div>
              <div className={styles.fsBadgeLbl}>{content.founder.badgeLbl}</div>
            </div>
          </div>
        </div>
        <div className={styles.fsContent}>
          <div className="sec-label g">{content.founder.label}</div>
          <h2 className="sec-h" style={{ color: '#fff' }}>{content.founder.name}</h2>
          <p className={styles.fsBody}>
            {content.founder.body}
          </p>
          <div className={styles.fsCreds}>
            {content.founder.creds.map((c, i) => (
              <div key={i} className={styles.fsCred}>
                <div className={styles.fsCredVal}>{c.v}</div>
                <div className={styles.fsCredLbl}>{c.l}</div>
              </div>
            ))}
          </div>
          <Link href={content.founder.cta.href} className="btn-gold">{content.founder.cta.label}</Link>
        </div>
      </section>

      {/* TEAM GRID */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label o">{content.team.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.team.heading }}></h2>
        <div className={styles.teamGrid}>
          {content.team.members.map((m, i) => (
            <div key={i} className={styles.teamCard}>
              <div className={`${styles.tcAvatar} ${styles[m.bg]}`}>
                <div className={styles.tcInitials}>{m.initials}</div>
                <div className={styles.tcRoleTag}>
                  <span className={styles.tcRoleName}>{m.name}</span>
                  <span className={`${styles.tcRoleCert} ${styles[m.certC]}`}>{m.cert}</span>
                </div>
              </div>
              <div className={styles.tcBody}>
                <div className={styles.tcName}>{m.name}</div>
                <div className={styles.tcTitle}>{m.title}</div>
                <p className={styles.tcDesc}>{m.desc}</p>
                <div className={styles.tcTags}>
                  {m.tags.map((t, j) => <span key={j} className={styles.tcTag}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className={styles.valuesStrip}>
        <div className="sec-label r" style={{ textAlign: 'center' }}>{content.values.label}</div>
        <h2 className="sec-h" style={{ textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: content.values.heading }}></h2>
        <div className={styles.valuesGrid}>
          {content.values.items.map((v, i) => (
            <div key={i} className={styles.valCard}>
              <div className={styles.valIcon}>{v.icon}</div>
              <div className={styles.valTitle}>{v.title}</div>
              <p className={styles.valDesc}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* JOIN CTA */}
      <section className={styles.joinCta}>
        <div className={styles.joinOrb} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="sec-label g" style={{ textAlign: 'center', marginBottom: '1rem' }}>{content.join.label}</div>
          <h2 className={styles.joinH} dangerouslySetInnerHTML={{ __html: content.join.heading }}></h2>
          <p className={styles.joinBody}>
            {content.join.body}
          </p>
          <Link href={content.join.cta.href} className="btn-gold">{content.join.cta.label}</Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
