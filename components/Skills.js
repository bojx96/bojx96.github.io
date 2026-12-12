"use client";

import { useState } from "react";
import styles from "./Skills.module.css";
import SkillIcon from "./SkillIcon";

const GROUPS = [
  {
    label: "Test Automation",
    items: [
      { name: "Selenium", icon: "/icons/selenium.svg" },
      { name: "Playwright", icon: "/icons/playwright.svg" },
      { name: "Pytest", icon: "/icons/pytest.svg" },
      { name: "Cucumber", icon: "/icons/cucumber.svg" },
    ],
  },
  {
    label: "API Testing",
    items: [
      { name: "Postman", icon: "/icons/postman.svg" },
      { name: "Internal testing tools", icon: null },
    ],
  },
  {
    label: "Performance",
    items: [{ name: "Locust", icon: "/icons/locust.svg", invertDark: true }],
  },
  {
    label: "CI/CD",
    items: [
      { name: "GitHub Actions", icon: "/icons/githubactions.svg" },
      { name: "Jenkins", icon: "/icons/jenkins.svg" },
      { name: "Docker", icon: "/icons/docker.svg" },
      { name: "Kubernetes", icon: "/icons/kubernetes.svg" },
    ],
  },
  {
    label: "Programming Stack",
    items: [
      { name: "Python", icon: "/icons/python.svg" },
      { name: "Go", icon: "/icons/go.svg" },
      { name: "React", icon: "/icons/react.svg" },
      { name: "Java", icon: "/icons/java.svg" },
    ],
  },
];

export default function Skills() {
  const [mode, setMode] = useState("text");

  return (
    <section id="skills" className={`container ${styles.skills}`}>
      <div className={styles.headingRow}>
        <h2 className={styles.heading}>Skills &amp; Tools</h2>
        <button
          type="button"
          className={styles.modeToggle}
          onClick={() => setMode((m) => (m === "text" ? "icons" : "text"))}
        >
          {mode === "text" ? "Icons" : "Text"}
        </button>
      </div>
      <div className={styles.grid}>
        {GROUPS.map((group) => (
          <div key={group.label} className={styles.group}>
            <p className={styles.groupLabel}>{group.label}</p>
            {mode === "text" ? (
              <p className={styles.groupItems}>
                {group.items.map((item) => item.name).join(", ")}
              </p>
            ) : (
              <div className={styles.iconRow}>
                {group.items
                  .filter((item) => item.icon)
                  .map((item) => (
                    <SkillIcon key={item.name} name={item.name} icon={item.icon} invertDark={item.invertDark} />
                  ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
