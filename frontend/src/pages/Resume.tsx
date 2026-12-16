import { profile, resume, skills } from "../data/profile";
import { usePageTitle } from "../hooks/usePageTitle";
import type { ResumeRole } from "../types";
import styles from "./Resume.module.css";

function Role({ role }: { role: ResumeRole }) {
  return (
    <div className={styles.role}>
      <h3>{role.title}</h3>
      <p className={styles.meta}>
        {role.org}
        <span>{role.period}</span>
      </p>
      <ul>
        {role.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
    </div>
  );
}

export default function Resume() {
  usePageTitle("Resume");

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Resume</h1>
        <p className={styles.summary}>{resume.summary}</p>
        {profile.resumeUrl && (
          <a className="button" href={profile.resumeUrl} download>
            Download PDF
          </a>
        )}
      </header>

      <section className={styles.section}>
        <h2>Experience</h2>
        <div>
          {resume.experience.map((r) => (
            <Role key={r.title} role={r} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Earlier experience</h2>
        <div>
          {resume.earlier.map((r) => (
            <Role key={r.title} role={r} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Bar and certifications</h2>
        <ul className={styles.plain}>
          {resume.certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Education</h2>
        <div>
          {resume.education.map((e) => (
            <div key={e.title} className={styles.school}>
              <h3>{e.title}</h3>
              <p className={styles.meta}>{e.org}</p>
              {e.note && <p>{e.note}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Skills</h2>
        <ul className={styles.plain}>
          {skills.map((g) => (
            <li key={g.category}>
              <strong>{g.category}:</strong> {g.items.join(", ")}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
