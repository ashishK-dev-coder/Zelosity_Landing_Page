import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './healing.module.css';

export const metadata = {
  title: 'Holistic Healing | Reiki, Hypnotherapy, NLP, PLR — Zelosity Delhi',
  description: 'Explore healing modalities at Zelosity: Reiki Grand Master healing, Hypnotherapy, NLP Coaching, Past Life Regression, Inner Child Healing and Art & Movement Therapy.',
};

const modalities = [
  { icon: '✨', name: 'Reiki Healing', desc: 'As a Reiki Grand Master, Apurva channels universal life force energy to clear blockages, restore energetic balance and accelerate healing in body, mind and spirit.', bens: ['Reduces stress and anxiety deeply', 'Accelerates physical recovery', 'Clears energetic blockages', 'Deepens meditation practice'] },
  { icon: '🌀', name: 'Hypnotherapy & NLP', desc: 'Access the subconscious mind to identify and release deep-seated patterns, fears and limiting beliefs. NLP provides practical tools for lasting behaviour change and peak performance.', bens: ['Overcome fears and phobias', 'Break unwanted habits', 'Build confidence and clarity', 'Reprogram limiting beliefs'] },
  { icon: '🔮', name: 'Past Life Regression (PLR)', desc: 'A deeply transformative therapy that accesses memories from previous lifetimes to understand recurring patterns, resolve karmic relationships and heal present-life challenges at their root.', bens: ['Understand life patterns', 'Resolve unexplained fears', 'Heal karmic wounds', 'Find life purpose clarity'] },
  { icon: '🎨', name: 'Art & Movement Therapy', desc: 'An integrative approach using creative expression, somatic movement and inner child healing to process trauma, release suppressed emotions and reconnect with authentic self-expression.', bens: ['Process trauma safely', 'Reconnect with creativity', 'Release suppressed emotions', 'Heal the inner child'] },
];

const hmRows = [
  { icon: '✨', name: 'Reiki Grand Master', desc: 'Universal life force energy healing' },
  { icon: '🌀', name: 'Hypnotherapy', desc: 'Subconscious mind reprogramming' },
  { icon: '🧠', name: 'NLP Coaching', desc: 'Neuro-linguistic programming' },
  { icon: '🔮', name: 'PLR Therapy', desc: 'Past Life Regression' },
  { icon: '👶', name: 'Inner Child Healing', desc: 'Emotional wound resolution' },
  { icon: '🎨', name: 'Art & Movement Therapy', desc: 'Creative expression as medicine' },
];

const reikiLevels = [
  { t: 'Level 1 — Shoden (Foundation)', d: 'Introduction to Reiki energy, self-healing techniques and the five Reiki principles for daily living.' },
  { t: 'Level 2 — Okuden (Advanced)', d: 'Sacred symbols, distance healing and working with others. Deepens the practitioner\'s healing channel.' },
  { t: 'Level 3 — Shinpiden (Master)', d: 'Master symbol, advanced techniques and personal mastery. Deepens spiritual connection.' },
  { t: 'Grand Master Level', d: 'Teaching lineage, attunements and full ability to initiate and train other Reiki practitioners.' },
];

export default function Healing() {
  return (
    <>
      <Navbar />
      <PageHero
        label="Holistic Therapies"
        title={`Healing <em class="gtext">Modalities</em>`}
        subtitle="True wellness goes beyond physical exercise — it's about emotional healing, mental clarity and spiritual growth through integrative practices."
      />

      {/* INTRO */}
      <section className={`sec ${styles.healIntro}`}>
        <div>
          <div className="sec-label p">Integrative Healing</div>
          <h2 className="sec-h">Where Ancient Wisdom<br /><em>Meets Modern Science</em></h2>
          <p className="sec-body" style={{ marginBottom: '1rem' }}>
            At Zelosity, healing is not one-size-fits-all. Apurva combines deep expertise across yoga, energy healing,
            hypnotherapy and creative arts to create personalised, multi-dimensional healing journeys.
          </p>
          <p className="sec-body" style={{ marginBottom: '1.5rem' }}>
            Every modality addresses the root cause — not just the symptom — empowering you to realign with your true
            potential and experience lasting transformation.
          </p>
          <Link href="/contact#book-session" className="btn-purple">Book a Healing Session</Link>
        </div>
        <div className={styles.healVisual}>
          <div className={styles.hmRows}>
            {hmRows.map((r, i) => (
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
        <div className="sec-label r">Deep Dive</div>
        <h2 className="sec-h">Our <em>Healing Therapies</em></h2>
        <div className={styles.healGrid}>
          {modalities.map((m, i) => (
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
            <div className="sec-label g">Energy Healing</div>
            <h2 className="sec-h" style={{ color: '#fff' }}>The Reiki <em>Journey at Zelosity</em></h2>
            <p style={{ fontSize: '15px', color: 'rgba(255,255,255,.6)', lineHeight: 2, fontWeight: 300, marginBottom: '2rem' }}>
              Apurva began her Reiki journey in 2013, which opened an entirely new dimension of understanding the spiritual body
              and how it heals itself. She has since attained Grand Master level and integrates Reiki into individual healing
              sessions and group yoga practice.
            </p>
            <Link href="/contact#book-session" className="btn-gold">Book a Reiki Session</Link>
          </div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="sec-label g" style={{ marginBottom: '1.5rem' }}>Reiki Levels Offered</div>
            <div className={styles.reikiLevels}>
              {reikiLevels.map((r, i) => (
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
