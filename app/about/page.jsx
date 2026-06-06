import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './about.module.css';
import contentData from '@/data/content.json';

const content = contentData.about;

export const metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
};

export default function About() {
  return (
    <>
      <Navbar />
      <PageHero
        label={content.hero.label}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
      />

      {/* BIO */}
      <section className={`sec ${styles.about2col}`}>
        <div>
          <div className="sec-label o">{content.bio.label}</div>
          <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.bio.heading }}></h2>
          
          {content.bio.paragraphs.map((p, i) => (
            <p key={i} className="sec-body" style={{ marginBottom: i === content.bio.paragraphs.length - 1 ? '0' : '1rem' }} dangerouslySetInnerHTML={{ __html: p }}></p>
          ))}
          
          <div className={styles.quals}>
            {content.bio.quals.map((q, i) => <span key={i} className={`qtag ${q.c}`}>{q.t}</span>)}
          </div>
        </div>
        <div>
          <div className={styles.quoteCard}>
            <div className={styles.qcTop}>
              <p className={styles.qcQ}>{content.bio.quote}</p>
            </div>
            <div className={styles.qcBot}>
              <div>
                <div className={styles.qcName}>{content.bio.quoteName}</div>
                <div className={styles.qcSub}>{content.bio.quoteSub}</div>
              </div>
              <span className="badge">{content.bio.quoteBadge}</span>
            </div>
          </div>
          <div className={styles.mediaBox}>
            <div className="sec-label o" style={{ marginBottom: '8px' }}>{content.bio.mediaLabel}</div>
            <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 2 }} dangerouslySetInnerHTML={{ __html: content.bio.mediaText }}></p>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label p">{content.timeline.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.timeline.heading }}></h2>
        <div className={styles.tlWrap}>
          <div className={styles.timeline}>
            {content.timeline.timeline1.map((t, i) => (
              <div key={i} className={styles.tlItem}>
                <span className={styles.tlDot} />
                <div className={styles.tlYear}>{t.year}</div>
                <div className={styles.tlTitle}>{t.title}</div>
                <p className={styles.tlBody}>{t.body}</p>
              </div>
            ))}
          </div>
          <div className={styles.timeline}>
            {content.timeline.timeline2.map((t, i) => (
              <div key={i} className={styles.tlItem}>
                <span className={styles.tlDot} />
                <div className={styles.tlYear}>{t.year}</div>
                <div className={styles.tlTitle}>{t.title}</div>
                <p className={styles.tlBody}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLLABS */}
      <section className="sec" style={{ background: '#fff' }}>
        <div className="sec-label g">{content.collaborations.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.collaborations.heading }}></h2>
        <div className={styles.collabGrid}>
          {content.collaborations.items.map((c, i) => (
            <div key={i} className={styles.collabCard}>
              <div className={styles.collabName}>{c.name}</div>
              <div className={styles.collabType}>{c.type}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href={content.collaborations.cta.href} className="btn-fire">{content.collaborations.cta.label}</Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
