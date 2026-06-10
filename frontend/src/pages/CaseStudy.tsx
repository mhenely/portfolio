import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, ImageIcon } from "lucide-react";
import { GithubIcon } from "../components/icons/BrandIcons";
import { caseStudies, projects } from "../data/profile";
import NotFound from "./NotFound";
import styles from "./CaseStudy.module.css";

export default function CaseStudy() {
  const { slug } = useParams();
  const study = caseStudies.find((c) => c.slug === slug);
  const project = projects.find((p) => p.slug === slug);

  if (!study || !project) return <NotFound />;

  return (
    <article className={styles.page}>
      <Link to="/#projects" className={styles.back}>
        <ArrowLeft size={16} /> Back to projects
      </Link>

      <header className={styles.header}>
        <p className={styles.kicker}>case study</p>
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.summary}>{study.summary}</p>
        <div className={styles.headerActions}>
          {study.url && (
            <a
              className={styles.primary}
              href={study.url}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={16} /> Visit live site
            </a>
          )}
          {project.repo && (
            <a
              className={styles.ghost}
              href={project.repo}
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon size={16} /> View code
            </a>
          )}
        </div>
      </header>

      <div className={styles.hero}>
        {project.image ? (
          <img src={project.image} alt={`${project.title} screenshot`} />
        ) : (
          <div className={styles.heroPlaceholder}>
            <ImageIcon size={28} />
            <span>
              Add a screenshot in /public and set `image` in the data file
            </span>
          </div>
        )}
      </div>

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
          <ul className={styles.factTech}>
            {project.tech.map((t) => (
              <li key={t} className={styles.tag}>
                {t}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
