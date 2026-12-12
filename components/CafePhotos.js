"use client";

import { useState } from "react";
import Image from "next/image";
import { getImageStyle } from "../lib/imagePosition";
import styles from "./CafePhotos.module.css";

export default function CafePhotos({ photos, name }) {
  const [index, setIndex] = useState(0);
  if (photos.length === 0) return null;

  const step = (delta) => setIndex((i) => (i + delta + photos.length) % photos.length);

  return (
    <div className={styles.frame}>
      <div className={styles.track} style={{ transform: `translateX(-${index * 100}%)` }}>
        {photos.map((src, i) => (
          <div key={src} className={styles.slide}>
            <Image
              src={src}
              alt={photos.length > 1 ? `${name}, photo ${i + 1} of ${photos.length}` : name}
              width={400}
              height={260}
              className={styles.photo}
              style={getImageStyle(src)}
            />
          </div>
        ))}
      </div>
      {photos.length > 1 && (
        <>
          <button type="button" className={`${styles.arrow} ${styles.prev}`} aria-label="Previous photo" onClick={() => step(-1)}>
            ‹
          </button>
          <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label="Next photo" onClick={() => step(1)}>
            ›
          </button>
          <p className={styles.counter} aria-hidden="true">
            {index + 1} / {photos.length}
          </p>
        </>
      )}
    </div>
  );
}
