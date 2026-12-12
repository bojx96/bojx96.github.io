import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getAllProjects, getProjectBySlug } from "../../../lib/projects";
import BackToHome from "./BackToHome";
import styles from "./page.module.css";

const updateDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "Asia/Singapore",
});

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.name} | Brandon Ong`,
    description: project.summary,
  };
}

export default async function ProjectDetail({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className={`container ${styles.detail}`}>
      <Suspense fallback={<Link href="/#projects" className={styles.back}>← Back to home</Link>}>
        <BackToHome />
      </Suspense>
      <h1 className={styles.title}>{project.name}</h1>
      <p className={styles.summary}>{project.summary}</p>

      <div className={styles.meta}>
        <div>
          <p className={styles.metaLabel}>{project.sample ? "What was tested" : "My role"}</p>
          <p className={styles.metaValue}>{project.whatWasTested}</p>
        </div>
        <div>
          <p className={styles.metaLabel}>Tools</p>
          <div className={styles.tools}>
            {project.tools.map((tool) => (
              <span key={tool} className={styles.tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className={styles.metaLabel}>Outcome</p>
          <p className={styles.metaValue}>{project.outcome}</p>
          {project.lastUpdated && (
            <p className={styles.lastUpdated}>
              Last updated{" "}
              <time dateTime={project.lastUpdated}>
                {updateDateFormatter.format(new Date(project.lastUpdated))}
              </time>
            </p>
          )}
        </div>
      </div>

      {project.logo && (
        <Image
          src={project.logo}
          alt={`${project.name} logo`}
          width={321}
          height={120}
          className={styles.logo}
        />
      )}
      <p className={styles.body}>{project.body}</p>

      {project.gallery && project.gallery.length > 0 && (
        <div className={styles.gallery}>
          {project.gallery.map((image) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className={styles.galleryImage}
            />
          ))}
        </div>
      )}

      <div className={styles.links}>
        {project.link && (
          <a href={project.link} className={styles.back} target="_blank" rel="noreferrer">
            View writeup ↗
          </a>
        )}
        {project.manual && (
          <a href={project.manual} className={styles.back} target="_blank" rel="noreferrer">
            User manual ↗
          </a>
        )}
      </div>
      {project.sample && (
        <p className={styles.outcomeNote}>
          Outcome figures above are sample placeholder data, not real results.
        </p>
      )}
    </main>
  );
}
