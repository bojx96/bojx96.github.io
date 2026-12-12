"use client";

import { useState } from "react";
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

const timelineEntries = ENTRIES.map((entry) => ({
  ...entry,
  id: entry.title + entry.date,
  projects: (entry.projectSlugs || []).map(getProjectBySlug).filter(Boolean),
}));
const detailEntryIds = timelineEntries
  .filter((entry) => entry.description || entry.projects.length > 0)
  .map((entry) => entry.id);

export default function Timeline() {
  const [expandedEntries, setExpandedEntries] = useState([]);
  const [previewEntry, setPreviewEntry] = useState(null);
  const allExpanded = expandedEntries.length === detailEntryIds.length;

  return (
    <section id="timeline" className={`container ${styles.timeline}`}>
      <div className={styles.headingRow}>
        <h2 className={styles.heading}>Timeline</h2>
        <button
          type="button"
          className={styles.modeToggle}
          aria-controls="timeline-entries"
          aria-expanded={allExpanded}
          onClick={() => {
            setPreviewEntry(null);
            setExpandedEntries(allExpanded ? [] : detailEntryIds);
          }}
        >
          {allExpanded ? "Hide details" : "Show details"}
        </button>
      </div>
      <div id="timeline-entries" className={styles.list}>
        {timelineEntries.map((entry) => {
          const hasDetails = entry.description || entry.projects.length > 0;
          const expanded = expandedEntries.includes(entry.id);
          const previewing = previewEntry === entry.id;
          const action = expanded ? "Hide details" : "Show details";
          return (
            <div
              key={entry.id}
              className={styles.entry}
              onPointerEnter={(event) => {
                if (hasDetails && !expanded && event.pointerType === "mouse" &&
                    window.matchMedia("(width > 640px) and (any-hover: hover)").matches) {
                  setPreviewEntry(entry.id);
                }
              }}
              onPointerLeave={(event) => {
                if (!previewing) return;
                const focused = document.activeElement;
                if (focused?.matches("a") && event.currentTarget.contains(focused)) {
                  setExpandedEntries((current) => [...current, entry.id]);
                }
                setPreviewEntry(null);
              }}
            >
              <span className={styles.dot} />
              <span className={styles.entryType}>{entry.type}</span>
              <div className={styles.entryHeader}>
                <span className={styles.entryTitle}>{entry.title}</span>
                <span className={styles.entryOrg}>{entry.org}</span>
                <span className={styles.entryDate}>{entry.date}</span>
              </div>
              {hasDetails && (
                <details className={styles.details} open={expanded || previewing} data-preview={previewing}>
                  <summary
                    className={styles.summary}
                    aria-label={`${action} for ${entry.title}`}
                    onClick={(event) => {
                      event.preventDefault();
                      setPreviewEntry(null);
                      setExpandedEntries((current) => expanded
                        ? current.filter((id) => id !== entry.id)
                        : [...current, entry.id]);
                    }}
                  >
                    {action}
                  </summary>
                  <div className={styles.detailsPanel}>
                    <div>
                      {entry.projects.length > 0 && (
                        <ul className={styles.projects}>
                          {entry.projects.map((project) => (
                            <li key={project.slug}>
                              <Link href={`/projects/${project.slug}/?from=timeline`} className={styles.projectLink}>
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
                    </div>
                  </div>
                </details>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
