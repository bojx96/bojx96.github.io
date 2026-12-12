"use client";

import { useState } from "react";
import { CAFE_SORTERS } from "../lib/cafes";
import CafeCard from "./CafeCard";
import styles from "./CafesList.module.css";

export default function CafesList({ cafes }) {
  const [sortBy, setSortBy] = useState("date");
  const sorted = [...cafes].sort(CAFE_SORTERS[sortBy]);

  return (
    <>
      <div className={styles.controls}>
        <label htmlFor="cafe-sort" className={styles.label}>
          Sort by
        </label>
        <select
          id="cafe-sort"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className={styles.select}
        >
          <option value="date">Date</option>
          <option value="rating">Rating</option>
        </select>
      </div>
      <div className={styles.grid}>
        {sorted.map((cafe) => (
          <CafeCard key={cafe.slug} cafe={cafe} />
        ))}
      </div>
    </>
  );
}
