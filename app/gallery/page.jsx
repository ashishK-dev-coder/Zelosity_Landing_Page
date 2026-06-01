'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import GalleryCard from '@/components/GalleryCard';
import GalleryLightbox from '@/components/GalleryLightbox';
import { galleryItems, galleryFilters, galleryFilterLabels } from '@/data/gallery';
import styles from './gallery.module.css';

const stats = [
  { n: '500+', l: 'Classes Conducted' },
  { n: '200+', l: 'Online Sessions' },
  { n: '50+', l: 'Corporate Events' },
  { n: '1000+', l: 'Students Transformed' },
];

export default function Gallery() {
  const [active, setActive] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const visible = active === 'all' ? galleryItems : galleryItems.filter((g) => g.cat === active);

  return (
    <>
      <Navbar />
      <PageHero
        label="Our Studio & Events"
        title={`The Zelosity <em class="gtext">Gallery</em>`}
        subtitle="A glimpse into life at Zelosity — classes, workshops, corporate events, healing sessions and community moments that make us who we are."
      />

      <div className={styles.galleryStats}>
        {stats.map((s, i) => (
          <div key={i} className={styles.gsItem}>
            <div className={styles.gsN}>{s.n}</div>
            <div className={styles.gsL}>{s.l}</div>
          </div>
        ))}
      </div>

      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label r">Browse</div>
        <h2 className="sec-h">Moments of <em>Transformation</em></h2>

        <div className={styles.filters}>
          {galleryFilters.map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${active === f ? styles.filterActive : ''}`}
              onClick={() => setActive(f)}
            >
              {galleryFilterLabels[f]}
            </button>
          ))}
        </div>

        <div className={styles.masonry}>
          {visible.map((g) => (
            <GalleryCard key={g.src} item={g} onOpen={setLightbox} />
          ))}
        </div>
      </section>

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

      <GalleryLightbox item={lightbox} onClose={() => setLightbox(null)} />

      <Footer />
    </>
  );
}
