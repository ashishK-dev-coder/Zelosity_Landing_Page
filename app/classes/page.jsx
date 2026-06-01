import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './classes.module.css';

export const metadata = {
  title: 'Yoga Classes | Zelosity Delhi — Hatha, Vinyasa, Kundalini & More',
  description: 'Explore yoga classes at Zelosity Pitampura: Hatha, Vinyasa, Kundalini, Dance Yoga, Yin, Prenatal and more. All levels welcome, in-studio & online.',
};

const classes = [
  { icon: '🌿', name: 'Hatha Yoga', desc: 'The foundation of all yoga styles — connecting breath with movement for strength, flexibility and inner stillness. Perfect for all levels.', tags: ['Beginner Friendly', 'Breath-Work', 'Alignment'], level: 'All Levels', dur: '60–75 min', levelClass: 'all' },
  { icon: '🔥', name: 'Vinyasa Flow', desc: 'A dynamic, creative practice linking movement with breath. Each class is uniquely sequenced to build heat, strength and meditative focus.', tags: ['Dynamic', 'Creative', 'Strength'], level: 'All Levels', dur: '60 min', levelClass: 'all' },
  { icon: '🌀', name: 'Kundalini Yoga', desc: 'A powerful technology of consciousness — using kriyas, breathwork, mantra and meditation to awaken your primal energy and expand awareness.', tags: ['Mantra', 'Breathwork', 'Meditation'], level: 'Intermediate', dur: '75–90 min', levelClass: 'inter' },
  { icon: '💃', name: 'Dance Yoga', desc: 'A joyful fusion of rhythmic movement, dance and yoga — unlocking creative expression, releasing stress and reconnecting you with the joy of movement.', tags: ['Fun', 'Expressive', 'Cardio'], level: 'All Levels', dur: '60 min', levelClass: 'all' },
  { icon: '🌙', name: 'Yin Yoga', desc: 'Slow, meditative practice targeting deep connective tissues. Postures are held for several minutes to release deep tension and cultivate inner stillness.', tags: ['Restorative', 'Deep Stretch', 'Meditative'], level: 'All Levels', dur: '75 min', levelClass: 'all' },
  { icon: '🤱', name: 'Prenatal Yoga', desc: 'Safe, nurturing yoga specially designed for expectant mothers — supporting physical well-being, emotional balance and a conscious connection with your baby.', tags: ['Safe', 'Nurturing', 'Postpartum'], level: 'All Levels', dur: '60 min', levelClass: 'all' },
];

const schedule = [
  { day: 'Monday', cls: 'Hatha Yoga', time: '7:00 AM · 6:30 PM' },
  { day: 'Tuesday', cls: 'Vinyasa Flow', time: '7:30 AM · 7:00 PM' },
  { day: 'Wednesday', cls: 'Kundalini Yoga', time: '6:30 AM · 6:00 PM' },
  { day: 'Thursday', cls: 'Dance Yoga', time: '8:00 AM · 7:30 PM' },
  { day: 'Friday', cls: 'Yin Yoga', time: '7:00 AM · 6:00 PM' },
  { day: 'Saturday', cls: 'Prenatal Yoga', time: '9:00 AM · 11:00 AM' },
  { day: 'Sunday', cls: 'Meditation', time: '7:00 AM · 10:00 AM' },
  { day: 'Weekdays', cls: 'Online Classes', time: 'Flexible Timing' },
  { day: 'Corporate', cls: 'On-site / Virtual', time: 'Custom Schedule' },
];

const corpPts = [
  { ico: 'o', icon: '🏢', text: 'Customised yoga & wellness programs tailored to your team\'s needs, schedule and goals.' },
  { ico: 'r', icon: '💻', text: 'Available on-site at your office or virtual — seamlessly integrated into your corporate wellness policy.' },
  { ico: 'p', icon: '📊', text: 'Proven results: reduced stress, improved productivity, and higher employee satisfaction across 15+ brands.' },
];

export default function Classes() {
  return (
    <>
      <Navbar />
      <PageHero
        label="Our Offerings"
        title={`Yoga <em class="gtext">Classes</em>`}
        subtitle="From dynamic flows to meditative yin — our diverse class offerings meet you exactly where you are, at every stage of your journey."
      />

      {/* CLASS CARDS */}
      <section className="sec" style={{ background: 'var(--off)' }}>
        <div className="sec-label o">All Classes</div>
        <h2 className="sec-h">Find Your <em>Perfect Practice</em></h2>
        <div className={styles.classesGrid}>
          {classes.map((c, i) => (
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
        <div className="sec-label g">Weekly Schedule</div>
        <h2 className="sec-h" style={{ color: '#fff' }}>Class <em>Schedule</em></h2>
        <div className={styles.schGrid}>
          {schedule.map((s, i) => (
            <div key={i} className={styles.schCard}>
              <div className={styles.schDay}>{s.day}</div>
              <div className={styles.schCls}>{s.cls}</div>
              <div className={styles.schSep} />
              <div className={styles.schTime}>{s.time}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
          <Link href="/contact#book-session" className="btn-gold">Book Your Spot</Link>
        </div>
      </section>

      {/* CORPORATE */}
      <section className="sec" style={{ background: '#fff' }}>
        <div className="sec-label r">Corporate Wellness</div>
        <h2 className="sec-h">Bring Zelosity to <em>Your Organisation</em></h2>
        <div className={styles.corp2col}>
          <ul className={styles.corpPts}>
            {corpPts.map((p, i) => (
              <li key={i}>
                <div className={`${styles.cpIco} ${styles[p.ico]}`}>{p.icon}</div>
                <span>{p.text}</span>
              </li>
            ))}
          </ul>
          <div className={styles.corpCtaBox}>
            <div className={styles.corpCtaH}>Ready to Transform Your Team?</div>
            <p className={styles.corpCtaB}>Contact us to discuss a customised corporate yoga & wellness programme tailored to your organisation's needs and culture.</p>
            <Link href="/contact#book-session" className="btn-fire">Enquire Now</Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
