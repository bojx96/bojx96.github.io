import styles from "./Footer.module.css";

const yearFormatter = new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "Asia/Singapore" });

export default function Footer() {
  return (
    <footer id="contact" className={`container ${styles.footer}`}>
      <h2 className={styles.heading}>Contact</h2>
      <p className={styles.body}>
        Reach out by email or find me on LinkedIn and GitHub.
      </p>
      <div className={styles.links}>
        <a href="mailto:bojx96@gmail.com" className="button">
          bojx96@gmail.com
        </a>
        <a href="https://www.linkedin.com/in/bojx" className="button buttonSecondary">
          LinkedIn
        </a>
        <a href="https://github.com/bojx96" className="button buttonSecondary">
          GitHub
        </a>
      </div>
      <p className={styles.copyright}>© {yearFormatter.format(new Date())} Brandon Ong</p>
    </footer>
  );
}
