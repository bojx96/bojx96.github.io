"use client";

import { useState } from "react";
import styles from "./SkillIcon.module.css";

export default function SkillIcon({ name, icon, invertDark }) {
  const [active, setActive] = useState(false);

  return (
    <button
      type="button"
      className={styles.item}
      aria-label={name}
      aria-pressed={active}
      onClick={() => setActive((v) => !v)}
    >
      <img
        src={icon}
        alt=""
        width={28}
        height={28}
        loading="lazy"
        className={invertDark ? styles.invertDark : undefined}
      />
      <span className={`${styles.label} ${active ? styles.labelVisible : ""}`}>{name}</span>
    </button>
  );
}
