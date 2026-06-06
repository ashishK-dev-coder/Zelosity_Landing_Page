'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import GalleryCard from '@/components/GalleryCard';
import GalleryLightbox from '@/components/GalleryLightbox';
import { galleryItems, galleryFilters, galleryFilterLabels } from '@/data/gallery';
import styles from './gallery.module.css';
import contentData from '@/data/content.json';

const content = contentData.gallery;

export default function Gallery() {
  const [active, setActive] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const visible = active === 'all' ? galleryItems : galleryItems.filter((g) => g.cat === active);

  return (
    <>
      <Navbar />
      <PageHero
        label={content.hero.label}
        title={content.hero.title}
        subtitle={content.hero.subtitle}
      />

      <div className={styles.galleryStats}>
        {content.stats.map((s, i) => (
          <div key={i} className={styles.gsItem}>
            <div className={styles.gsN}>{s.n}</div>
            <div className={styles.gsL}>{s.l}</div>
          </div>
        ))}
      </div>

      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="sec-label r">{content.browse.label}</div>
        <h2 className="sec-h" dangerouslySetInnerHTML={{ __html: content.browse.heading }}></h2>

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
        <div className="sec-label p" style={{ textAlign: 'center', marginBottom: '1rem' }}>{content.instagram.label}</div>
        <h2 className="sec-h" style={{ textAlign: 'center' }} dangerouslySetInnerHTML={{ __html: content.instagram.heading }}></h2>
        <p style={{ fontSize: '15px', color: 'var(--muted)', maxWidth: '500px', margin: '.5rem auto 2rem', fontWeight: 300, lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: content.instagram.body }}>
        </p>
        <a href={content.instagram.cta.href} target="_blank" rel="noreferrer" className="btn-fire">
          {content.instagram.cta.label}
        </a>
      </section>

      <GalleryLightbox item={lightbox} onClose={() => setLightbox(null)} />

      <Footer />
    </>
  );
}
