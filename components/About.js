import styles from "./About.module.css";

const HISTORY = [
  { role: "Computer Science graduate", connector: "from", place: "SUTD" },
  { role: "Software Engineering intern", connector: "at", place: "HDB" },
  { role: "Frontend Software Engineer", connector: "for", place: "startups" },
];

export default function About() {
  return (
    <section id="about" className={`container ${styles.about}`}>
      <h2 className={styles.heading}>About</h2>
      <p className={styles.intro}>
        I&apos;m a <span className={styles.current}>Software QA Engineer at Garena</span>, working on systems that
        handle 400+ payment channels and millions of API calls daily. I also build tools that make my team&apos;s
        work easier.
      </p>
      <p className={styles.path}>
        {HISTORY.map((step) => (
          <span key={step.role} className={styles.step}>
            <span className={styles.role}>{step.role}</span>{" "}
            <span className={styles.place}>
              {step.connector} {step.place}
            </span>
          </span>
        ))}
      </p>
      <p className={`${styles.path} ${styles.closing}`}>
        Still, a full-time coffee drinker + part-time café hopper.
      </p>
    </section>
  );
}
