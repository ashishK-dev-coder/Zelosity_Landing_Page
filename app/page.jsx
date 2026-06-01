import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export const metadata = {
  title: 'Zelosity® — The Future of Wellness | Yoga & Holistic Healing Delhi',
  description: 'Ancient wisdom, modern transformation. E-RYT500 certified yoga, meditation teacher training, reiki healing in Pitampura, Delhi.',
};

const stats = [
  { n: '200+', l: 'Online Sessions' },
  { n: '15+', l: 'Corporate Brands' },
  { n: '500h', l: 'Yoga Alliance' },
  { n: '10+', l: 'Yoga Styles' },
];

const pillars = [
  { icon: '🌿', name: 'Yoga Classes', desc: 'Hatha, Vinyasa, Kundalini, Dance Yoga, Yin and more — for all levels, in-studio and online.', link: '/classes', color: 'var(--gold-dk)', linkLabel: 'View Classes →' },
  { icon: '🧘', name: 'Teacher Training', desc: 'Certified Meditation Teacher Training Program — 4 weekends, Yoga Alliance recognised.', link: '/programs', color: 'var(--red)', linkLabel: 'View Programs →' },
  { icon: '✨', name: 'Holistic Healing', desc: 'Reiki, Hypnotherapy, NLP, PLR and Art & Movement Therapy for deep, lasting transformation.', link: '/healing', color: 'var(--purple)', linkLabel: 'View Healing →' },
];

const brands = ['Reebok','Reliance','Adobe','HUL','Ernst & Young','PepsiCo','Myntra','Walmart','IBM Asia Pacific','Pinkathon','Sumitomo','Kotak Securities'];

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />

        <div className={styles.heroTxt}>
          <div className={styles.hEye}>The Future of Wellness</div>

          <div className={styles.heroHeadline}>
            <h1 className={styles.heroH1}>
              Where Yoga<br />
              <em className="gtext">Meets Holistic</em><br />
              <span style={{ color: 'rgba(255,255,255,.92)' }}>Healing</span>
            </h1>

            <div className={styles.heroVisual}>
              <div className={styles.heroRing}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/hero/Hero-section.png"
                  alt="Zelosity yoga class"
                  className={styles.heroImage}
                  width={300}
                  height={300}
                  fetchPriority="high"
                />
                <div className={`${styles.hfCard} ${styles.hfTop}`}>
                  <div className={styles.hfTag}><span className={styles.hfDot}/> Certified</div>
                  <div className={styles.hfVal}>E-RYT 500 · RPYT</div>
                </div>
                <div className={`${styles.hfCard} ${styles.hfBot}`}>
                  <div className={styles.hfTag}>Experience</div>
                  <div className={styles.hfVal} style={{ fontSize: '22px', color: 'var(--orange)' }}>15+</div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)' }}>Years of Teaching</div>
                </div>
              </div>
            </div>
          </div>

          <p className={styles.heroSub}>
            Ancient wisdom, modern transformation — guided by internationally certified E-RYT500 instructor Apurva Saxena at Zelosity, Pitampura, Delhi.
          </p>
          <div className={styles.heroBtns}>
            <Link href="/classes" className="btn-fire">Explore Classes</Link>
            <Link href="/programs" className="btn-gold">Meditation TTP</Link>
          </div>
          <div className={styles.heroMini}>
            <div className={styles.hmi}><label>Instagram</label><span>@apurvaa_yoga_</span></div>
            <div className={styles.hmi}><label>Phone</label><span>+91 99531 73966</span></div>
            <div className={styles.hmi}><label>Location</label><span>Pitampura, Delhi</span></div>
          </div>
        </div>
      </section>

      <div className="grad-line gbar" />

      {/* STATS */}
      <div className={styles.statsBar}>
        {stats.map((s, i) => (
          <div key={i} className={styles.stat}>
            <div className={styles.statN}>{s.n}</div>
            <div className={styles.statL}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* 3 PILLARS */}
      <section className={`sec ${styles.pillarsSection}`}>
        <div style={{ textAlign: 'center' }}>
          <div className="sec-label r" style={{ display: 'inline-block' }}>What We Offer</div>
        </div>
        <h2 className="sec-h" style={{ textAlign: 'center', marginTop: '1rem' }}>
          Explore Our <em>Classes & Healing</em>
        </h2>
        <div className={styles.pillars3}>
          {pillars.map((p, i) => (
            <Link key={i} href={p.link} className={styles.pillarCard} style={{ borderColor: ['var(--gold)', 'var(--red)', 'var(--purple)'][i] }}>
              <div className={styles.pillarIcon}>{p.icon}</div>
              <div className={styles.pillarName}>{p.name}</div>
              <p className={styles.pillarDesc}>{p.desc}</p>
              <div style={{ marginTop: '1.5rem' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: p.color, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  {p.linkLabel}
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/classes" className="btn-outline">View All Classes</Link>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className={`sec ${styles.aboutTeaser}`}>
        <div>
          <div className="sec-label o">Meet the Founder</div>
          <h2 className="sec-h">Apurva Saxena —<br /><em>15+ Years of Transformation</em></h2>
          <p className="sec-body" style={{ marginBottom: '1.5rem' }}>
            Internationally certified E-RYT500, RPYT, YACEP yoga educator. Founder of Zelosity & Fitness Groovee.
            Lead teacher for SimpliFit India. Reebok India ambassador. Featured on ABP News and All India Radio.
          </p>
          <Link href="/about" className="btn-outline">Read Full Story</Link>
        </div>
        <div className={styles.quoteBox}>
          <div className={styles.quoteText}>
            "Yoga is not just a practice — it is a path to rediscovering your true self."
          </div>
          <div className={styles.quoteAuthor}>— Apurva Saxena, Founder Zelosity</div>
          <div className={styles.quoteTags}>
            <span className="qtag g">E-RYT 500</span>
            <span className="qtag o">RPYT</span>
            <span className="qtag r">YACEP</span>
            <span className="qtag p">MA Yoga</span>
            <span className="qtag g">Reiki Grand Master</span>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className={styles.testiDark}>
        <div className="sec-label r" style={{ textAlign: 'center', marginBottom: '1rem' }}>What Students Say</div>
        <p className={styles.testiQ}>
          "Apurva's teaching goes beyond yoga postures — she creates a genuine space for deep healing and self-discovery. Truly extraordinary."
        </p>
        <div className={styles.testiA}>— Student, Zelosity Meditation Teacher Training Program</div>
        <div style={{ marginTop: '2rem' }}>
          <Link href="/contact#book-session" className="btn-gold">Join a Class Today</Link>
        </div>
      </section>

      {/* BRANDS */}
      <div className={styles.brands}>
        <div className={styles.brandsLbl}>Trusted by Leading Brands & Corporates</div>
        <div className={styles.brandsFlex}>
          {brands.map((b, i) => (
            <span key={i} className={styles.bchip}>{b}</span>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
