import CafePhotos from "./CafePhotos";
import { getMapsUrl } from "../lib/cafes";
import styles from "./CafeCard.module.css";

const TAG_CLASS = {
  Recommended: "tagRecommended",
  "Skip this": "tagSkip",
};

const dateFormatter = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "Asia/Singapore" });

export default function CafeCard({ cafe }) {
  const tagClass = styles[TAG_CLASS[cafe.tag]] || styles.tagDefault;

  return (
    <div className={styles.card}>
      <CafePhotos photos={cafe.photos} name={cafe.name} />
      <div className={styles.body}>
        <div className={styles.header}>
          <p className={styles.name}>{cafe.name}</p>
          <span className={`${styles.tag} ${tagClass}`}>{cafe.tag}</span>
        </div>
        <p className={styles.neighborhood}>{cafe.neighborhood}</p>
        <p className={styles.date}>{dateFormatter.format(new Date(cafe.date))}</p>
        <p className={styles.rating} aria-label={`Rating ${cafe.rating} out of 5`}>
          {"★".repeat(cafe.rating)}
          {"☆".repeat(5 - cafe.rating)}
        </p>
        <p className={styles.ordered}>Ordered: {cafe.ordered}</p>
        <p className={styles.review}>{cafe.review}</p>
        <a
          href={getMapsUrl(cafe)}
          className={styles.mapsLink}
          target="_blank"
          rel="noreferrer"
        >
          View on Maps ↗
        </a>
      </div>
    </div>
  );
}
