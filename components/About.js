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
        handle 400+ payment channels and millions of API calls daily. I also build tools that cut pain points for my
        team. Before that, I was a:
      </p>
      <p className={styles.path}>
        {HISTORY.map((step) => (
          <span key={step.role}>
            <span className={styles.role}>{step.role}</span>{" "}
            <span className={styles.place}>
              {step.connector} {step.place}
            </span>
            <br />
          </span>
        ))}
        <span className={styles.closing}>and a full time coffee drinker + part time cafe hopper.</span>
      </p>
    </section>
  );
}
