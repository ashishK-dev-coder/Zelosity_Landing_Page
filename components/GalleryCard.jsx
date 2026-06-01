'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from '@/app/gallery/gallery.module.css';

export default function GalleryCard({ item, onOpen }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={styles.gcard} onClick={() => onOpen(item)}>
      <div
        className={styles.gcardInner}
        style={{ height: item.h, background: imgError ? item.bg : '#111' }}
      >
        {!imgError && (
          <Image
            src={item.src}
            alt={item.title}
            fill
            sizes="(max-width: 480px) 100vw, (max-width: 900px) 50vw, 33vw"
            className={styles.gcardImg}
            onError={() => setImgError(true)}
          />
        )}
        <div className={styles.gOverlay}><span>View</span></div>
        <div className={styles.gcardLabel}>{item.label}</div>
      </div>
    </div>
  );
}
