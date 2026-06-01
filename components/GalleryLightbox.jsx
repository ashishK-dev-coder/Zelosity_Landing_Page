'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from '@/app/gallery/gallery.module.css';

export default function GalleryLightbox({ item, onClose }) {
  const [imgError, setImgError] = useState(false);

  if (!item) return null;

  return (
    <div className={styles.lightbox} onClick={onClose}>
      <div className={styles.lbInner} onClick={(e) => e.stopPropagation()}>
        <button className={styles.lbClose} onClick={onClose} aria-label="Close gallery preview">
          ×
        </button>
        <div
          className={styles.lbImgWrap}
          style={{ background: imgError ? item.bg : '#111' }}
        >
          {!imgError && (
            <Image
              src={item.src}
              alt={item.title}
              fill
              sizes="(max-width: 900px) 90vw, 700px"
              className={styles.lbImg}
              onError={() => setImgError(true)}
              priority
            />
          )}
        </div>
        <div className={styles.lbCap}>{item.title}</div>
        <div className={styles.lbCat}>{item.catLabel}</div>
      </div>
    </div>
  );
}
