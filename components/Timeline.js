import Link from "next/link";
import styles from "./Timeline.module.css";
import { getProjectBySlug } from "../lib/projects";

const ENTRIES = [
  {
    type: "Work",
    title: "Frontend Intern",
    org: "Steady",
    date: "Dec 2021 – Jan 2022",
    description: "Built ReactJS web app pages and an Express auth proxy middleware.",
  },
  {
    type: "Work",
    title: "Software Engineer Intern",
    org: "Housing & Development Board",
    date: "Sep 2022 – Feb 2023",
    description: "Built e-Service in Java, automated frontend testing with Python and Selenium.",
  },
  {
    type: "Education",
    title: "Exchange Programme",
    org: "KAIST, South Korea",
    date: "Feb 2023 – Jul 2023",
  },
  {
    type: "Education",
    title: "Graduated",
    org: "Singapore University of Technology and Design (SUTD)",
    date: "May 2024",
    projectSlugs: ["namu", "betterflow-dbs-signup", "balik-kampung-codefiesta"],
  },
  {
    type: "Work",
    title: "Software QA Engineer",
    org: "Garena",
    date: "Sept 2024 - Present",
    description: "Built tools to reduce the manual effort of writing and running backend API tests.",
    projectSlugs: ["backend-api-test-pipeline"],
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className={`container ${styles.timeline}`}>
      <h2 className={styles.heading}>Timeline</h2>
      <div className={styles.list}>
        {ENTRIES.map((entry) => {
          const projects = (entry.projectSlugs || [])
            .map(getProjectBySlug)
            .filter(Boolean);
          const hasProjects = projects.length > 0;
          const hasDetails = hasProjects || Boolean(entry.description);
          return (
            <div key={entry.title + entry.date} className={styles.entry}>
              <span className={styles.dot} />
              <span className={styles.entryType}>{entry.type}</span>
              <div className={styles.entryHeader}>
                <span className={styles.entryTitle}>{entry.title}</span>
                <span className={styles.entryOrg}>{entry.org}</span>
                <span className={styles.entryDate}>{entry.date}</span>
              </div>
              {hasDetails && (
                <details className={styles.details}>
                  <summary className={styles.summary}>
                    <span className={styles.showDetails}>Show details</span>
                    <span className={styles.hideDetails}>Hide details</span>
                  </summary>
                  {hasProjects && (
                    <ul className={styles.projects}>
                      {projects.map((project) => (
                        <li key={project.slug}>
                          <Link href={`/projects/${project.slug}/`} className={styles.projectLink}>
                            <span className={styles.projectName}>{project.name}</span>
                            {": "}
                            {project.summary}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {entry.description && (
                    <p className={styles.description}>{entry.description}</p>
                  )}
                </details>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
