import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './programs.module.css';

export const metadata = {
  title: 'Meditation Teacher Training Program | Zelosity Delhi',
  description: 'Yoga Alliance certified Meditation Teacher Training Program at Zelosity, Delhi. 4 weekends, comprehensive curriculum led by E-RYT500 Apurva Saxena.',
};

const curriculum = [
  { n: '01', s: 'Foundations of Meditation', sub: 'History, philosophy & the science of mindfulness' },
  { n: '02', s: 'Pranayama & Breathwork', sub: 'Advanced breathing techniques for transformation' },
  { n: '03', s: 'Chakra Science & Energy', sub: 'Understanding the subtle body and energy centres' },
  { n: '04', s: 'Yoga Nidra & Deep Rest', sub: 'The art of conscious sleep and restoration' },
  { n: '05', s: 'Teaching Methodology', sub: 'How to hold space, sequence and guide others' },
];

const details = [
  { l: 'Duration', v: '4 Weekends' },
  { l: 'Level', v: 'All Levels Welcome' },
  { l: 'Certification', v: 'Yoga Alliance' },
  { l: 'Fee', v: '₹15,000 (Installments OK)' },
];

const otherPrograms = [
  { icon: '🧘', name: 'YTT 200 Hour', desc: 'Complete foundational teacher training in Hatha & Vinyasa. Ideal for aspiring yoga teachers or dedicated practitioners.', badge: 'o', badgeText: 'Beginner' },
  { icon: '🏆', name: 'YTT 500 Hour', desc: 'Master level teacher training — an advanced deep-dive into yoga philosophy, asana, pranayama and teaching practicum.', badge: 'r', badgeText: 'Advanced' },
  { icon: '✨', name: 'Reiki Certification', desc: 'Learn to channel universal life force energy for healing. Offered at Levels 1, 2, 3 and Grand Master under Apurva Saxena.', badge: 'p', badgeText: 'All Levels' },
];

const whoAttends = [
  { icon: '🌱', title: 'Yoga Practitioners', desc: 'Deepen your personal practice and understanding of meditation.' },
  { icon: '🎯', title: 'Aspiring Teachers', desc: 'Gain the certification and skills to guide others confidently.' },
  { icon: '💼', title: 'Wellness Professionals', desc: 'Add mindfulness facilitation to your existing coaching toolkit.' },
  { icon: '🔄', title: 'Anyone Seeking Change', desc: 'Use meditation as a tool for personal healing and transformation.' },
  { icon: '🧠', title: 'Therapists & Coaches', desc: 'Integrate evidence-based mindfulness into your clinical practice.' },
  { icon: '✨', title: 'Spiritual Seekers', desc: 'Explore the deeper dimensions of consciousness and inner knowing.' },
];

const steps = [
  { n: '01', t: 'Contact Us', d: 'Reach out via Instagram, WhatsApp or the contact form' },
  { n: '02', t: 'Pay Deposit', d: 'Submit first installment to confirm your spot' },
  { n: '03', t: 'Begin Journey', d: 'Receive materials & join your first weekend session' },
];

export default function Programs() {
  return (
    <>
      <Navbar />
      <PageHero
        label="Training Programs"
        title={`Meditation <em class="gtext">Teacher Training</em>`}
        subtitle="A transformative 4-weekend certification program — Yoga Alliance recognised — designed to make you a confident, compassionate meditation teacher."
      />

      {/* FLAGSHIP PROGRAM */}
      <section className={styles.progDark}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="sec-label g">Flagship Program</div>
          <h2 className="sec-h" style={{ color: '#fff' }}>Meditation <em>Teacher Training</em><br />Program (TTP)</h2>
          <p className={styles.pdBody}>
            A comprehensive, immersive certification designed for practitioners who wish to share the transformative gift of
            meditation with others. Over 4 weekends, you will develop deep personal practice, gain thorough theoretical
            grounding, and build practical teaching skills under the mentorship of Apurva Saxena.
          </p>
          <div className={styles.pdDets}>
            {details.map((d, i) => (
              <div key={i} className={styles.pdDet}>
                <div className={styles.pdDetL}>{d.l}</div>
                <div className={styles.pdDetV}>{d.v}</div>
              </div>
            ))}
          </div>
          <Link href="/contact#book-session" className="btn-gold">Enroll Now</Link>
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="sec-label g" style={{ marginBottom: '1.5rem' }}>Curriculum Overview</div>
          <ul className={styles.curList}>
            {curriculum.map((c, i) => (
              <li key={i} className={styles.curItem}>
                <span className={styles.curN}>{c.n}</span>
                <div>
                  <span className={styles.curS}>{c.s}</span>
                  <span className={styles.curSub}>{c.sub}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OTHER PROGRAMS */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label o">More Programs</div>
        <h2 className="sec-h">Other <em>Training Offerings</em></h2>
        <div className={styles.opGrid}>
          {otherPrograms.map((p, i) => (
            <div key={i} className={styles.opCard}>
              <div className={styles.opIcon}>{p.icon}</div>
              <div className={styles.opName}>{p.name}</div>
              <p className={styles.opDesc}>{p.desc}</p>
              <span className={`${styles.opBadge} ${styles[p.badge]}`}>{p.badgeText}</span>
            </div>
          ))}
        </div>
      </section>

      {/* WHO ATTENDS */}
      <section className="sec" style={{ background: '#fff' }}>
        <div className="sec-label r">Who Is This For?</div>
        <h2 className="sec-h">This Program Is <em>For You If…</em></h2>
        <div className={styles.whoGrid}>
          {whoAttends.map((w, i) => (
            <div key={i} className={styles.whoCard}>
              <div className={styles.whoIcon}>{w.icon}</div>
              <div className={styles.whoTitle}>{w.title}</div>
              <p className={styles.whoDesc}>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ENROLL STEPS */}
      <section className={styles.stepsDark}>
        <div className="sec-label g" style={{ textAlign: 'center', marginBottom: '1rem' }}>How to Enroll</div>
        <h2 className="sec-h" style={{ color: '#fff', textAlign: 'center' }}>Three Simple <em>Steps</em></h2>
        <div className={styles.stepsGrid}>
          {steps.map((s, i) => (
            <div key={i} className={styles.stepBox}>
              <div className={styles.stepN} style={{ color: ['var(--gold)', 'var(--orange)', 'var(--red)'][i] }}>{s.n}</div>
              <div className={styles.stepT}>{s.t}</div>
              <p className={styles.stepD}>{s.d}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <Link href="/contact#book-session" className="btn-fire">Get in Touch to Enroll</Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
