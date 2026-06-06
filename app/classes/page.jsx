import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './classes.module.css';
import contentData from '@/data/content.json';

const content = contentData.classes;

export const metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
};

export default function Classes() {
  return (
    <>
      <Navbar />
      <PageHero
        label={content.hero.label}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
      />

      {/* CLASS CARDS */}
      <section className="sec" style={{ background: 'var(--off)' }}>
        <div className="sec-label o">{content.allClasses.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.allClasses.heading }}></h2>
        <div className={styles.classesGrid}>
          {content.allClasses.items.map((c, i) => (
            <div key={i} className={styles.classCard}>
              <div className={styles.ccTop}>
                <div className={styles.ccIcon}>{c.icon}</div>
                <div className={styles.ccName}>{c.name}</div>
                <p className={styles.ccDesc}>{c.desc}</p>
                <div className={styles.ccTags}>
                  {c.tags.map((t, j) => <span key={j} className={styles.ctag}>{t}</span>)}
                </div>
              </div>
              <div className={styles.ccBot}>
                <span className={`${styles.ccLevel} ${styles[c.levelClass]}`}>{c.level}</span>
                <span className={styles.ccDur}>{c.dur}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SCHEDULE */}
      <section className={styles.schDark}>
        <div className="sec-label g">{content.schedule.label}</div>
        <h2 className="sec-h" style={{ color: '#fff' }} dangerouslySetInnerHTML={{ __html: content.schedule.heading }}></h2>
        <div className={styles.schGrid}>
          {content.schedule.items.map((s, i) => (
            <div key={i} className={styles.schCard}>
              <div className={styles.schDay}>{s.day}</div>
              <div className={styles.schCls}>{s.cls}</div>
              <div className={styles.schSep} />
              <div className={styles.schTime}>{s.time}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
          <Link href={content.schedule.cta.href} className="btn-gold">{content.schedule.cta.label}</Link>
        </div>
      </section>

      {/* CORPORATE */}
      <section className="sec" style={{ background: '#fff' }}>
        <div className="sec-label r">{content.corporate.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.corporate.heading }}></h2>
        <div className={styles.corp2col}>
          <ul className={styles.corpPts}>
            {content.corporate.points.map((p, i) => (
              <li key={i}>
                <div className={`${styles.cpIco} ${styles[p.ico]}`}>{p.icon}</div>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
          <div className={styles.corpCtaBox}>
            <div className={styles.corpCtaH}>{content.corporate.ctaBox.heading}</div>
            <p className={styles.corpCtaB}>{content.corporate.ctaBox.body}</p>
            <Link href={content.corporate.ctaBox.cta.href} className="btn-fire">{content.corporate.ctaBox.cta.label}</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
