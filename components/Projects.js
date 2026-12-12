import Link from "next/link";
import { getAllProjects } from "../lib/projects";
import styles from "./Projects.module.css";

export default function Projects() {
  const projects = getAllProjects();

  return (
    <section id="projects" className={`container ${styles.projects}`}>
      <h2 className={styles.heading}>Projects</h2>
      <div className={styles.grid}>
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}/`}
            className={styles.card}
          >
            <p className={styles.cardTitle}>{project.name}</p>
            <p className={styles.cardSummary}>{project.summary}</p>
            <div className={styles.cardTools}>
              {project.tools.map((tool) => (
                <span key={tool} className={styles.tool}>
                  {tool}
                </span>
              ))}
            </div>
            <p className={styles.cardAction}>View project →</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
