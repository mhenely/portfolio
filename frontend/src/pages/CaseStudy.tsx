import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ProjectImages from "../components/ProjectImages";
import { caseStudies, projects } from "../data/profile";
import NotFound from "./NotFound";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./CaseStudy.module.css";

export default function CaseStudy() {
  const { slug } = useParams();
  const study = caseStudies.find((c) => c.slug === slug);
  const project = projects.find((p) => p.slug === slug);
  usePageTitle(project?.title ?? "Page not found");

  if (!study || !project) return <NotFound />;

  return (
    <article className={styles.page}>
      <Link to={`/${project.kind}`} className={styles.back}>
        <ArrowLeft size={16} />{" "}
        {project.kind === "governance" ? "Governance" : "Software"}
      </Link>

      <header className={styles.header}>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.summary}>{study.summary}</p>
        <div className={styles.headerActions}>
          {study.url && (
            <a
              className="button"
              href={study.url}
              target="_blank"
              rel="noreferrer"
            >
              Visit the site
            </a>
          )}
          {study.related && (
            <Link
              className="button quiet"
              to={`/projects/${study.related.slug}`}
            >
              {study.related.label}
            </Link>
          )}
          {project.repo && (
            <a
              className="button quiet"
              href={project.repo}
              target="_blank"
              rel="noreferrer"
            >
              View the code
            </a>
          )}
        </div>
      </header>

      {project.images && (
        <div className={styles.images}>
          <ProjectImages images={project.images} />
        </div>
      )}

      <div className={styles.body}>
        <div className={styles.content}>
          {study.sections.map((section) => (
            <section key={section.heading} className={styles.section}>
              <h2 className={styles.sectionHeading}>{section.heading}</h2>
              {section.body.map((para, i) => (
                <p key={i} className={styles.para}>
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside className={styles.facts}>
          <h2 className={styles.factsTitle}>At a glance</h2>
          <dl className={styles.factList}>
            {study.facts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </article>
  );
}
