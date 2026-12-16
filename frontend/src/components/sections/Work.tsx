import { Link } from "react-router-dom";
import { projects } from "../../data/profile";
import type { Project } from "../../types";
import ProjectImages from "../ProjectImages";
import styles from "./Work.module.css";

const groups: { kind: Project["kind"]; title: string }[] = [
  { kind: "governance", title: "Governance and legal" },
  { kind: "software", title: "Software" },
];

function Entry({ project: p }: { project: Project }) {
  return (
    <article className={styles.entry}>
      <h3 className={styles.entryTitle}>{p.title}</h3>
      <p className={styles.desc}>{p.description}</p>
      <p className={styles.tech}>{p.tech.join(", ")}</p>
      {(p.hasCaseStudy || p.demo || p.repo) && (
        <div className={styles.links}>
          {p.hasCaseStudy && (
            <Link
              to={`/projects/${p.slug}`}
              aria-label={`${p.title} case study`}
            >
              Read the case study
            </Link>
          )}
          {p.demo && (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.title} live site`}
            >
              Visit the site
            </a>
          )}
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.title} code on GitHub`}
            >
              View the code
            </a>
          )}
        </div>
      )}
      {p.images && (
        <div className={styles.images}>
          <ProjectImages images={p.images} />
        </div>
      )}
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className={styles.section} aria-label="Work">
      {groups.map((g) => (
        <div key={g.kind} className={styles.group}>
          <h2 className={styles.groupTitle}>{g.title}</h2>
          <div className={styles.entries}>
            {projects
              .filter((p) => p.kind === g.kind)
              .map((p) => (
                <Entry key={p.slug} project={p} />
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}
