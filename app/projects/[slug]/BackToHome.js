"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import styles from "./page.module.css";

export default function BackToHome() {
  const fromTimeline = useSearchParams().get("from") === "timeline";

  return (
    <Link href={fromTimeline ? "/#timeline" : "/#projects"} className={styles.back}>
      ← Back to home
    </Link>
  );
}
