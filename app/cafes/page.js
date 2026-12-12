import Link from "next/link";
import { getAllCafes } from "../../lib/cafes";
import CafesList from "../../components/CafesList";
import styles from "./page.module.css";

export const metadata = {
  title: "Cafes & Coffee | Brandon Ong",
  description: "Cafes and coffee tried, with short reviews.",
};

export default function CafesPage() {
  const cafes = getAllCafes();

  return (
    <main className={`container ${styles.list}`}>
      <Link href="/" className={styles.back}>
        ← Back to home
      </Link>
      <h1 className={styles.title}>Cafes & Coffee</h1>
      <CafesList cafes={cafes} />
    </main>
  );
}
