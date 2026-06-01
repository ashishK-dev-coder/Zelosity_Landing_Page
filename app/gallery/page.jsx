'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import styles from './gallery.module.css';

const galleryItems = [
  { cat: 'studio', h: 280, bg: 'linear-gradient(135deg,#1a2e1a,#2a4a28)', label: '🌿 Hatha Vinyasa Flow — Morning Class', title: 'Hatha Vinyasa Flow — Morning Class', catLabel: 'Studio Classes' },
  { cat: 'corporate', h: 200, bg: 'linear-gradient(135deg,#2e1a0a,#4a2e10)', label: '🏃 Reebok Raahgiri — Connaught Place', title: 'Reebok India — Raahgiri Yoga Event, CP', catLabel: 'Corporate Events' },
  { cat: 'healing', h: 240, bg: 'linear-gradient(135deg,#100815,#200a30)', label: '✨ Reiki Group Healing Circle', title: 'Reiki Group Healing Session', catLabel: 'Healing Sessions' },
  { cat: 'training', h: 220, bg: 'linear-gradient(135deg,#1a1a0a,#2e2e14)', label: '📿 Meditation TTP — Weekend Session', title: 'Meditation Teacher Training Program — Weekend 1', catLabel: 'Teacher Training' },
  { cat: 'outdoor', h: 300, bg: 'linear-gradient(135deg,#0a1a2e,#142a4a)', label: '☀️ International Yoga Day — Outdoor', title: 'International Yoga Day — Outdoor Session', catLabel: 'Outdoor & Events' },
  { cat: 'studio', h: 200, bg: 'linear-gradient(135deg,#1a0a2e,#2e1450)', label: '🔮 Kundalini Yoga — Evening Class', title: 'Kundalini Yoga Class — Evening', catLabel: 'Studio Classes' },
  { cat: 'corporate', h: 260, bg: 'linear-gradient(135deg,#1a0a0a,#3a1414)', label: '🏢 Reliance Industries — 2,00,000 Employees', title: 'Reliance Industries — International Yoga Day 2019', catLabel: 'Corporate Events' },
  { cat: 'healing', h: 220, bg: 'linear-gradient(135deg,#1a150a,#2e2514)', label: '🎵 Sound Bowl Meditation', title: 'Sound Bowl Meditation — Group Session', catLabel: 'Healing Sessions' },
  { cat: 'outdoor', h: 280, bg: 'linear-gradient(135deg,#0a1a0a,#142e14)', label: '🏃‍♀️ Pinkathon — Deer Park, New Delhi', title: 'Pinkathon — Yoga at Deer Park, Delhi', catLabel: 'Outdoor & Events' },
  { cat: 'training', h: 200, bg: 'linear-gradient(135deg,#0a1a1a,#142e2e)', label: '🧘 YTT 500 — Group Practice', title: 'YTT 500 — Group Asana Practice', catLabel: 'Teacher Training' },
  { cat: 'studio', h: 250, bg: 'linear-gradient(135deg,#1a0a14,#300a28)', label: '💃 Dance Yoga — Friday Flow', title: 'Dance Yoga — Friday Flow', catLabel: 'Studio Classes' },
  { cat: 'corporate', h: 220, bg: 'linear-gradient(135deg,#1a0a0a,#2e1010)', label: '💼 Adobe India — Corporate Session', title: 'Adobe India — Corporate Wellness Session', catLabel: 'Corporate Events' },
  { cat: 'studio', h: 260, bg: 'linear-gradient(135deg,#0a0a1a,#14142e)', label: '🌙 Yin Yoga — Sunday Deep Rest', title: 'Yin Yoga — Sunday Deep Rest', catLabel: 'Studio Classes' },
  { cat: 'healing', h: 200, bg: 'linear-gradient(135deg,#0f0a1a,#1e1430)', label: '🧠 NLP Coaching Workshop', title: 'NLP Coaching Workshop', catLabel: 'Healing Sessions' },
  { cat: 'outdoor', h: 280, bg: 'linear-gradient(135deg,#0a1414,#14242a)', label: '🏔️ Int\'l Yoga Festival — Rishikesh 2017', title: 'International Yoga Festival — Rishikesh 2017', catLabel: 'Outdoor & Events' },
];

const stats = [
  { n: '500+', l: 'Classes Conducted' },
  { n: '200+', l: 'Online Sessions' },
  { n: '50+', l: 'Corporate Events' },
  { n: '1000+', l: 'Students Transformed' },
];

const filters = ['all', 'studio', 'corporate', 'training', 'healing', 'outdoor'];
const filterLabels = { all: 'All', studio: 'Studio Classes', corporate: 'Corporate Events', training: 'Teacher Training', healing: 'Healing Sessions', outdoor: 'Outdoor & Events' };

export default function Gallery() {
  const [active, setActive] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const visible = active === 'all' ? galleryItems : galleryItems.filter(g => g.cat === active);

  return (
    <>
      <Navbar />
      <PageHero
        label="Our Studio & Events"
        title={`The Zelosity <em class="gtext">Gallery</em>`}
        subtitle="A glimpse into life at Zelosity — classes, workshops, corporate events, healing sessions and community moments that make us who we are."
      />

      {/* GALLERY STATS */}
      <div className={styles.galleryStats}>
        {stats.map((s, i) => (
          <div key={i} className={styles.gsItem}>
            <div className={styles.gsN}>{s.n}</div>
            <div className={styles.gsL}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* FILTER + GRID */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label r">Browse</div>
        <h2 className="sec-h">Moments of <em>Transformation</em></h2>

        <div className={styles.filters}>
          {filters.map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${active === f ? styles.filterActive : ''}`}
              onClick={() => setActive(f)}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>

        <div className={styles.masonry}>
          {visible.map((g, i) => (
            <div
              key={i}
              className={styles.gcard}
              onClick={() => setLightbox(g)}
            >
              <div
                className={styles.gcardInner}
                style={{ height: g.h, background: g.bg }}
              >
                <div className={styles.gOverlay}><span>View</span></div>
                <div className={styles.gcardLabel}>{g.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INSTAGRAM CTA */}
      <section style={{ background: '#fff', padding: '4rem 4.5rem', textAlign: 'center' }}>
        <div className="sec-label p" style={{ textAlign: 'center', marginBottom: '1rem' }}>Follow Along</div>
        <h2 className="sec-h" style={{ textAlign: 'center' }}>See More on <em>Instagram</em></h2>
        <p style={{ fontSize: '15px', color: 'var(--muted)', maxWidth: '500px', margin: '.5rem auto 2rem', fontWeight: 300, lineHeight: 1.8 }}>
          Follow <strong style={{ color: 'var(--black)' }}>@apurvaa_yoga_</strong> for daily yoga inspiration, class updates, workshop announcements and behind-the-scenes moments from Zelosity.
        </p>
        <a href="https://instagram.com/apurvaa_yoga_" target="_blank" rel="noreferrer" className="btn-fire">
          📸 Follow @apurvaa_yoga_
        </a>
      </section>

      {/* LIGHTBOX */}
      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <div className={styles.lbInner} onClick={e => e.stopPropagation()}>
            <button className={styles.lbClose} onClick={() => setLightbox(null)}>×</button>
            <div className={styles.lbImg} style={{ background: lightbox.bg, height: 360, borderRadius: 12 }} />
            <div className={styles.lbCap}>{lightbox.title}</div>
            <div className={styles.lbCat}>{lightbox.catLabel}</div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
