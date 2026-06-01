import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './team.module.css';

export const metadata = {
  title: 'Our Team | Zelosity Yoga Studio Delhi',
  description: 'Meet the certified yoga educators, healers and wellness practitioners behind Zelosity — united by a shared mission to transform lives.',
};

const teamMembers = [
  { initials: 'RP', bg: 'bg2', name: 'Riya Patel', title: 'Hatha & Vinyasa Instructor', cert: 'RYT 200', certC: 'o', desc: 'RYT 200 certified yoga teacher specialising in Hatha and Vinyasa flows. Known for her calm, nurturing teaching style and ability to make beginners feel instantly at ease.', tags: ['Hatha', 'Vinyasa', 'Beginners'] },
  { initials: 'MK', bg: 'bg3', name: 'Meera Kapoor', title: 'Kundalini & Meditation Guide', cert: 'RYT 500', certC: 'p', desc: 'A dedicated Kundalini practitioner with over 8 years of experience. Meera guides students through transformative breathwork and mantra practices that awaken inner energy.', tags: ['Kundalini', 'Meditation', 'Breathwork'] },
  { initials: 'SS', bg: 'bg4', name: 'Simran Sharma', title: 'Prenatal Yoga Specialist', cert: 'RPYT', certC: 'r', desc: 'Registered Prenatal Yoga Teacher (RPYT) with special training in postpartum recovery. Simran creates safe, empowering spaces for mothers at every stage of their journey.', tags: ['Prenatal', 'Postnatal', 'Restorative'] },
  { initials: 'AT', bg: 'bg5', name: 'Arjun Thakur', title: 'Ashtanga & Pilates Coach', cert: 'RYT 200', certC: 'g', desc: 'Trained in classical Ashtanga under a lineage teacher in Mysore and certified in Mat Pilates under ISSA. Arjun\'s classes focus on discipline, alignment and functional strength.', tags: ['Ashtanga', 'Pilates', 'Strength'] },
  { initials: 'NK', bg: 'bg6', name: 'Neha Khanna', title: 'Reiki Healer & Yin Instructor', cert: 'Reiki Master', certC: 'p', desc: 'Reiki Level 3 practitioner and Yin Yoga teacher trained under Apurva Saxena. Neha combines energy healing with slow, meditative yoga for a deeply restorative experience.', tags: ['Reiki', 'Yin Yoga', 'Energy Healing'] },
  { initials: 'PD', bg: 'bg2', name: 'Priya Dixit', title: 'Dance Yoga Facilitator', cert: 'Dance Yoga', certC: 'o', desc: 'A trained classical dancer and RYT 200 certified yoga teacher, Priya brings joyful, expressive energy to her Dance Yoga sessions — blending movement, music and mindfulness.', tags: ['Dance Yoga', 'Tabata', 'Movement'] },
];

const values = [
  { icon: '🌱', title: 'Authentic Practice', desc: 'Every teacher at Zelosity is a genuine, committed practitioner — not just an instructor. We teach from lived experience and personal transformation.' },
  { icon: '🤝', title: 'Holistic Approach', desc: 'We honour the whole person — body, mind, and spirit. Every class and session is designed to address more than just the physical.' },
  { icon: '📚', title: 'Lifelong Learning', desc: 'Our team continuously trains, studies and grows. We bring the latest evidence-based wellness practices alongside ancient yogic wisdom.' },
  { icon: '💛', title: 'Compassionate Space', desc: 'Zelosity is a judgment-free sanctuary. Every student is welcomed exactly as they are, with kindness, patience and unconditional support.' },
];

const founderCreds = [
  { v: 'E-RYT 500', l: 'Yoga Alliance' }, { v: 'RPYT', l: 'Prenatal Yoga' },
  { v: 'Reiki Grand Master', l: 'Energy Healing' }, { v: 'NLP Coach', l: 'Mind Coaching' },
  { v: 'PLR Therapist', l: 'Past Life Regression' }, { v: 'Hypnotherapist', l: 'Subconscious Healing' },
];

export default function Team() {
  return (
    <>
      <Navbar />
      <PageHero
        label="The People Behind Zelosity"
        title={`Meet Our <em class="gtext">Team</em>`}
        subtitle="A passionate collective of certified yoga educators, healers and wellness practitioners — united by a shared mission to transform lives."
      />

      {/* FOUNDER SPOTLIGHT */}
      <section className={styles.founderSpot}>
        <div className={styles.fsAvatarWrap}>
          <div className={styles.fsAvatarRing}>
            <div className={styles.fsAvatarInner}>
              <Image
                src="/team/Founder.jpeg"
                alt="Apurva Saxena, Founder of Zelosity"
                fill
                sizes="(max-width: 480px) 200px, (max-width: 900px) 220px, 240px"
                className={styles.fsAvatarImg}
                priority
              />
            </div>
            <div className={styles.fsBadge}>
              <div className={styles.fsBadgeVal}>15+</div>
              <div className={styles.fsBadgeLbl}>Yrs Teaching</div>
            </div>
          </div>
        </div>
        <div className={styles.fsContent}>
          <div className="sec-label g">Founder & Lead Educator</div>
          <h2 className="sec-h" style={{ color: '#fff' }}>Apurva Saxena</h2>
          <p className={styles.fsBody}>
            Internationally certified E-RYT500, RPYT, YACEP yoga educator with a Master's in Yoga. Founder of Zelosity & Fitness Groovee,
            lead teacher for SimpliFit India, Reebok India ambassador, and featured on ABP News & All India Radio. With over 15 years of
            dedicated teaching, Apurva brings a rare synthesis of ancient yogic wisdom and modern healing modalities.
          </p>
          <div className={styles.fsCreds}>
            {founderCreds.map((c, i) => (
              <div key={i} className={styles.fsCred}>
                <div className={styles.fsCredVal}>{c.v}</div>
                <div className={styles.fsCredLbl}>{c.l}</div>
              </div>
            ))}
          </div>
          <Link href="/about" className="btn-gold">Read Full Story</Link>
        </div>
      </section>

      {/* TEAM GRID */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label o">Our Team</div>
        <h2 className="sec-h">The Zelosity <em>Family</em></h2>
        <div className={styles.teamGrid}>
          {teamMembers.map((m, i) => (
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
        <div className="sec-label r" style={{ textAlign: 'center' }}>What Drives Us</div>
        <h2 className="sec-h" style={{ textAlign: 'center' }}>Our <em>Core Values</em></h2>
        <div className={styles.valuesGrid}>
          {values.map((v, i) => (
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
          <div className="sec-label g" style={{ textAlign: 'center', marginBottom: '1rem' }}>Join Us</div>
          <h2 className={styles.joinH}>Passionate About Yoga & <em>Wellness?</em></h2>
          <p className={styles.joinBody}>
            We're always looking for dedicated, certified yoga teachers and healers to join the Zelosity family. If you share our values, we'd love to hear from you.
          </p>
          <Link href="/contact#book-session" className="btn-gold">Get in Touch</Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
