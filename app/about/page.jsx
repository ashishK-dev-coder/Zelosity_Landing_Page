import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './about.module.css';

export const metadata = {
  title: 'About Zelosity & Apurva Saxena | E-RYT500 Yoga Educator Delhi',
  description: 'Learn about Apurva Saxena — internationally certified E-RYT500, RPYT yoga educator, Reiki Grand Master, NLP Coach and founder of Zelosity, Pitampura Delhi.',
};

const quals = [
  { c: 'g', t: 'E-RYT 500' }, { c: 'o', t: 'RPYT' }, { c: 'r', t: 'YACEP' }, { c: 'p', t: 'MA Yoga' },
  { c: 'g', t: 'Reiki Grand Master' }, { c: 'o', t: 'NLP Coach' }, { c: 'r', t: 'PLR Therapist' },
  { c: 'p', t: 'Hypnotherapist' }, { c: 'g', t: 'Pilates ISSA' }, { c: 'o', t: 'Dance Yoga' },
];

const timeline1 = [
  { year: '2010', title: 'Hatha Yoga Training', body: 'First formal training at The Yoga Guru Academy, affiliated with Yoga Alliance International.' },
  { year: '2013', title: '500hr Master Level', body: 'Completed 500 hours Master level in Hatha Life Transformational Yoga at Sri Ma School. Studied Chakra Science. Began Reiki practice.' },
  { year: '2014', title: 'Grand Master Level', body: 'Completed Grand Master level. Personally trained by Swami Vidyananda, founder of Life Transformational Yoga.' },
];
const timeline2 = [
  { year: '2014–15', title: 'Reebok India Ambassador', body: 'Led weekly yoga sessions for 400–500 people at Raahgiri, Connaught Place on behalf of Reebok India.' },
  { year: '2016–18', title: 'Mokshaytan Yog Affiliation', body: 'Fitness Groovee affiliated with Mokshaytan Yog Sansthan — Ministry of Ayush, Govt of India. Licensed to teach Certificate & Diploma courses.' },
  { year: '2020–Now', title: 'Zelosity & Global Reach', body: 'Founded Zelosity; led 200+ online sessions; corporate wellness for Reliance, Adobe, HUL, Walmart & more; teaching for Sangha Yoga, San Francisco.' },
];

const collabs = [
  { name: 'SimpliFit India', type: 'Corporate Wellness' },
  { name: 'Sangha Yoga SF', type: 'International Teaching' },
  { name: 'Yoga Alliance', type: 'E-RYT 500 · RPYT · YACEP' },
  { name: 'Ministry of Ayush', type: 'Govt Affiliation' },
  { name: 'Reebok India', type: 'Brand Ambassador' },
  { name: 'Pinkathon', type: 'Wellness Partner' },
  { name: 'India Int\'l Centre', type: 'Workshops' },
  { name: 'Delhi Tourism', type: 'Events' },
];

export default function About() {
  return (
    <>
      <Navbar />
      <PageHero
        label="Our Story"
        title={`About <em class="gtext">Zelosity</em> &amp;<br/>Apurva Saxena`}
        subtitle="An internationally certified yoga educator, healer and mindfulness expert with over 15 years of transformative teaching experience."
      />

      {/* BIO */}
      <section className={`sec ${styles.about2col}`}>
        <div>
          <div className="sec-label o">The Founder</div>
          <h2 className="sec-h">A Life Devoted<br /><em>to Yoga & Healing</em></h2>
          <p className="sec-body" style={{ marginBottom: '1rem' }}>
            Internationally certified with Yoga Alliance, Apurva is a Hatha Yoga Master with RYT 500 & RPYT.
            Her expertise spans Hatha, Kundalini, Ashtanga, Yin Yoga and Dance Yoga. She is also lead teacher
            for corporate wellness firm SimpliFit, India.
          </p>
          <p className="sec-body" style={{ marginBottom: '1rem' }}>
            She runs both <strong>Zelosity</strong> (Yoga School) and <strong>Fitness Groovee</strong> (Yoga Studio)
            in New Delhi — both affiliated with Yoga Alliance International.
          </p>
          <p className="sec-body">
            Her Chair Yoga was practiced by over 2,00,000 Reliance employees on International Yoga Day 2019.
            She was featured on ABP News and was a panelist on All India Radio.
          </p>
          <div className={styles.quals}>
            {quals.map((q, i) => <span key={i} className={`qtag ${q.c}`}>{q.t}</span>)}
          </div>
        </div>
        <div>
          <div className={styles.quoteCard}>
            <div className={styles.qcTop}>
              <p className={styles.qcQ}>"Yoga is not just a practice — it is a path to rediscovering your true self and realigning with your highest potential."</p>
            </div>
            <div className={styles.qcBot}>
              <div>
                <div className={styles.qcName}>Apurva Saxena</div>
                <div className={styles.qcSub}>Founder, Zelosity · Pitampura, Delhi</div>
              </div>
              <span className="badge">ABP News</span>
            </div>
          </div>
          <div className={styles.mediaBox}>
            <div className="sec-label o" style={{ marginBottom: '8px' }}>Media & Recognition</div>
            <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 2 }}>
              <strong style={{ color: 'var(--black)' }}>ABP News</strong> · <strong style={{ color: 'var(--black)' }}>All India Radio</strong> ·{' '}
              <strong style={{ color: 'var(--black)' }}>Reebok India Ambassador</strong> · <strong style={{ color: 'var(--black)' }}>Reliance Industries</strong> ·{' '}
              International Yoga Festival Rishikesh · Ministry of Ayush, Govt of India · Delhi Tourism · India International Centre
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label p">Career Journey</div>
        <h2 className="sec-h">A <em>Journey of Learning</em> & Growth</h2>
        <div className={styles.tlWrap}>
          <div className={styles.timeline}>
            {timeline1.map((t, i) => (
              <div key={i} className={styles.tlItem}>
                <span className={styles.tlDot} />
                <div className={styles.tlYear}>{t.year}</div>
                <div className={styles.tlTitle}>{t.title}</div>
                <p className={styles.tlBody}>{t.body}</p>
              </div>
            ))}
          </div>
          <div className={styles.timeline}>
            {timeline2.map((t, i) => (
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
        <div className="sec-label g">Collaborations & Affiliations</div>
        <h2 className="sec-h">Where We've <em>Made an Impact</em></h2>
        <div className={styles.collabGrid}>
          {collabs.map((c, i) => (
            <div key={i} className={styles.collabCard}>
              <div className={styles.collabName}>{c.name}</div>
              <div className={styles.collabType}>{c.type}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/contact#book-session" className="btn-fire">Connect With Us</Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
