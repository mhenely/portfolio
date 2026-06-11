import { useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, FileText, ArrowUpRight, ImageIcon } from "lucide-react";
import { GithubIcon } from "../icons/BrandIcons";
import { projects, profile } from "../../data/profile";
import type { Project } from "../../types";
import styles from "./Projects.module.css";

/** The live demo URL, with the "me" store falling back to profile.storeUrl. */
function demoUrl(p: Project): string {
  if (p.demo) return p.demo;
  if (p.slug === "me-store") return profile.storeUrl;
  return "";
}

function Thumb({ project }: { project: Project }) {
  if (project.image) {
    return (
      <img
        className={styles.thumbImg}
        src={project.image}
        alt={`${project.title} screenshot`}
      />
    );
  }
  return (
    <div className={styles.thumbPlaceholder} aria-hidden="true">
      <ImageIcon size={20} />
      <span>screenshot</span>
    </div>
  );
}

export default function Projects() {
  const defaultFeatured =
    projects.find((p) => p.featured)?.slug ?? projects[0].slug;
  const [featuredSlug, setFeaturedSlug] = useState(defaultFeatured);

  const featured = projects.find((p) => p.slug === featuredSlug) ?? projects[0];
  const rest = projects.filter((p) => p.slug !== featured.slug);

  const featuredDemo = demoUrl(featured);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <span className={styles.kicker}>
            01 <span className={styles.dash}>—</span> projects
          </span>
          <h2 className={styles.title}>Projects</h2>
          <p className={styles.sub}>
            Click a project below to feature it. Each card links out to the live
            site
            {projects.some((p) => p.hasCaseStudy) && " or a full case study"}.
          </p>
        </header>

        {/* Featured project ------------------------------------------------ */}
        <article className={styles.featured}>
          <div className={styles.featuredThumb}>
            <Thumb project={featured} />
          </div>
          <div className={styles.featuredBody}>
            <div className={styles.badgeRow}>
              <span className={styles.badge}>featured</span>
            </div>
            <h3 className={styles.featuredTitle}>{featured.title}</h3>
            <p className={styles.desc}>{featured.description}</p>
            <ul className={styles.tech}>
              {featured.tech.map((t) => (
                <li key={t} className={styles.tag}>
                  {t}
                </li>
              ))}
            </ul>
            <div className={styles.actions}>
              {featuredDemo && (
                <a
                  className={styles.actionPrimary}
                  href={featuredDemo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={16} />
                  {featured.demoLabel ?? "Live site"}
                </a>
              )}
              {featured.hasCaseStudy && (
                <Link
                  className={styles.action}
                  to={`/projects/${featured.slug}`}
                >
                  <FileText size={16} />
                  Case study
                </Link>
              )}
              {featured.repo && (
                <a
                  className={styles.action}
                  href={featured.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GithubIcon size={16} />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </article>

        {/* The rest — click to feature ------------------------------------ */}
        <ul className={styles.grid}>
          {rest.map((p) => (
            <li key={p.slug} className={styles.cardWrap}>
              {/* GitHub link is a sibling of the feature button (never nested) */}
              {p.repo && (
                <a
                  className={styles.cardRepo}
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.title} on GitHub`}
                >
                  <GithubIcon size={16} />
                </a>
              )}
              <button
                className={styles.card}
                onClick={() => setFeaturedSlug(p.slug)}
                aria-label={`Feature ${p.title}`}
              >
                <div className={styles.cardThumb}>
                  <Thumb project={p} />
                </div>
                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <ul className={styles.tech}>
                    {p.tech.slice(0, 3).map((t) => (
                      <li key={t} className={styles.tag}>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className={styles.featureHint}>
                    <ArrowUpRight size={14} /> Click to feature
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
