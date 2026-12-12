import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={`container ${styles.hero}`}>
      <p className={styles.eyebrow}>Currently a Software QA Engineer</p>
      <h1 className={styles.headline}>
        To build is to test,
        <br />
        To test is to break.
      </h1>
      <p className={styles.subtext}>
        I used to build them, now I break them.
      </p>
      <div className={styles.actions}>
        <a href="#contact" className="button">
          Contact
        </a>
        <a href="#projects" className="button buttonSecondary">
          View projects
        </a>
      </div>
    </section>
  );
}
