import { Link } from "react-router-dom";
import ProjectImages from "../components/ProjectImages";
import { projects } from "../data/profile";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./Section.module.css";

export default function Software() {
  usePageTitle("Software");

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Software</h1>
        <p>Products I designed, built and run on my own.</p>
      </header>

      {projects
        .filter((p) => p.kind === "software")
        .map((p) => (
          <section key={p.slug} className={`${styles.section} ${styles.split}`}>
            <div>
              <h2>{p.title}</h2>
              <p>{p.description}</p>
              <p className={styles.tech}>{p.tech.join(", ")}</p>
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
            </div>
            {p.images && <ProjectImages images={p.images} />}
          </section>
        ))}
    </div>
  );
}
