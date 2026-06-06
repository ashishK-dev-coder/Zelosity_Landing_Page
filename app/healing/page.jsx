import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './healing.module.css';
import contentData from '@/data/content.json';

const content = contentData.healing;

export const metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
};

export default function Healing() {
  return (
    <>
      <Navbar />
      <PageHero
        label={content.hero.label}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
      />

      {/* INTRO */}
      <section className={`sec ${styles.healIntro}`}>
        <div>
          <div className="sec-label p">{content.intro.label}</div>
          <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.intro.heading }}></h2>
          
          {content.intro.paragraphs.map((p, i) => (
            <p key={i} className="sec-body" style={{ marginBottom: i === content.intro.paragraphs.length - 1 ? '1.5rem' : '1rem' }}>
              {p}
            </p>
          ))}
          
          <Link href={content.intro.cta.href} className="btn-purple">{content.intro.cta.label}</Link>
        </div>
        <div className={styles.healVisual}>
          <div className={styles.hmRows}>
            {content.intro.hmRows.map((r, i) => (
              <div key={i} className={styles.hmRow}>
                <span className={styles.hmIco}>{r.icon}</span>
                <div>
                  <div className={styles.hmName}>{r.name}</div>
                  <div className={styles.hmDesc}>{r.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HEALING CARDS */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label r">{content.therapies.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.therapies.heading }}></h2>
        <div className={styles.healGrid}>
          {content.therapies.modalities.map((m, i) => (
            <div key={i} className={styles.healCard}>
              <div className={styles.healIcon}>{m.icon}</div>
              <div className={styles.healName}>{m.name}</div>
              <p className={styles.healDesc}>{m.desc}</p>
              <ul className={styles.healBens}>
                {m.bens.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* REIKI SECTION */}
      <section className={styles.reikiSec}>
        <div className={styles.reiki2col}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="sec-label g">{content.reiki.label}</div>
            <h2 className="sec-h" style={{ color: '#fff' }} dangerouslySetInnerHTML={{ __html: content.reiki.heading }}></h2>
            <p style={{ fontSize: '15px', color: 'rgba(255,255,255,.6)', lineHeight: 2, fontWeight: 300, marginBottom: '2rem' }}>
              {content.reiki.body}
            </p>
            <Link href={content.reiki.cta.href} className="btn-gold">{content.reiki.cta.label}</Link>
          </div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="sec-label g" style={{ marginBottom: '1.5rem' }}>{content.reiki.levelsLabel}</div>
            <div className={styles.reikiLevels}>
              {content.reiki.levels.map((r, i) => (
                <div key={i} className={styles.rl}>
                  <div className={styles.rlT}>{r.t}</div>
                  <p className={styles.rlD}>{r.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
