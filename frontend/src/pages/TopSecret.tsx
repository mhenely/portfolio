import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/icons/BrandIcons";
import { profile, resume, skills } from "../data/profile";
import { useSecrets } from "../secrets/SecretsProvider";
import type { ResumeEntry } from "../types";
import styles from "./TopSecret.module.css";

function Entry({ entry }: { entry: ResumeEntry }) {
  return (
    <div className={styles.entry}>
      <div className={styles.entryHead}>
        <div>
          <h3 className={styles.entryTitle}>{entry.title}</h3>
          <p className={styles.entryOrg}>{entry.org}</p>
        </div>
        <span className={styles.entryPeriod}>{entry.period}</span>
      </div>
      {entry.points.length > 0 && (
        <ul className={styles.points}>
          {entry.points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function TopSecret() {
  const { discover } = useSecrets();

  useEffect(() => {
    discover("top-secret");
  }, [discover]);

  return (
    <article className={styles.page}>
      <Link to="/" className={styles.back}>
        <ArrowLeft size={16} /> Back home
      </Link>

      <div className={styles.banner}>
        <span className={styles.prompt}>$</span> access --level=recruiter{"\n"}
        <span className={styles.granted}>→ access granted. welcome.</span>
      </div>

      <header className={styles.header}>
        <h1 className={styles.title}>The resume</h1>
        <p className={styles.lede}>
          You went looking — so here’s the good stuff, no gatekeeping. Read it
          here or take the PDF.
        </p>
        <div className={styles.actions}>
          {profile.resumeUrl && (
            <a className={styles.primary} href={profile.resumeUrl} download>
              <Download size={16} /> Download PDF
            </a>
          )}
          <a className={styles.ghost} href={`mailto:${profile.email}`}>
            <Mail size={16} /> {profile.email}
          </a>
          {profile.linkedin && (
            <a
              className={styles.ghost}
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          )}
          {profile.github && (
            <a
              className={styles.ghost}
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon size={16} /> GitHub
            </a>
          )}
        </div>
      </header>

      <section className={styles.block}>
        <h2 className={styles.blockTitle}>Summary</h2>
        <p className={styles.summary}>{resume.summary}</p>
      </section>

      <section className={styles.block}>
        <h2 className={styles.blockTitle}>Experience</h2>
        {resume.experience.map((e) => (
          <Entry key={`${e.title}-${e.org}`} entry={e} />
        ))}
      </section>

      <section className={styles.block}>
        <h2 className={styles.blockTitle}>Education</h2>
        {resume.education.map((e) => (
          <Entry key={`${e.title}-${e.org}`} entry={e} />
        ))}
      </section>

      <section className={styles.block}>
        <h2 className={styles.blockTitle}>Skills</h2>
        <ul className={styles.skills}>
          {skills
            .flatMap((g) => g.items)
            .map((item) => (
              <li key={item} className={styles.tag}>
                {item}
              </li>
            ))}
        </ul>
      </section>
    </article>
  );
}
