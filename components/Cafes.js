import Link from "next/link";
import { getFeaturedCafes } from "../lib/cafes";
import CafeCard from "./CafeCard";
import styles from "./Cafes.module.css";

export default function Cafes() {
  const cafes = getFeaturedCafes(3);

  return (
    <section id="cafes" className={`container ${styles.cafes}`}>
      <h2 className={styles.heading}>Cafes & Coffee</h2>
      <div className={styles.grid}>
        {cafes.map((cafe) => (
          <CafeCard key={cafe.slug} cafe={cafe} />
        ))}
      </div>
      <Link href="/cafes/" className={`button buttonSecondary ${styles.viewAll}`}>
        View all →
      </Link>
    </section>
  );
}
