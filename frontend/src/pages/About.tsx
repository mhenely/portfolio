import { Link } from "react-router-dom";
import { projects, resume, skills } from "../data/profile";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./Section.module.css";

const store = projects.find((p) => p.slug === "me-store");

export default function About() {
  usePageTitle("About");

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>About</h1>
        <p>
          I studied law at Washington University in St. Louis and software
          engineering at Codesmith. I’ve worked in litigation, advised companies
          on executive and financial liability risk, and shipped full-stack
          products on my own.
        </p>
      </header>

      {store && (
        <section id="me-store" className={styles.section}>
          <div className={styles.split}>
            <h2>Get to know me</h2>
            <div>
              <p>
                I built shopALot, the “Me” store, and stocked it with the things
                I love instead of things to buy: the sports I play and follow,
                the food I crave, places I’ve been, and the books and records I
                keep going back to.
              </p>
              <div className={styles.links}>
                <a href={store.demo} target="_blank" rel="noreferrer">
                  Browse shopALot
                </a>
                <a href={store.repo} target="_blank" rel="noreferrer">
                  View the code
                </a>
              </div>
            </div>
          </div>
          {store.images?.map((img) => (
            <img
              key={img.src}
              className={styles.wide}
              src={img.src}
              alt={img.alt}
            />
          ))}
        </section>
      )}

      <section className={`${styles.section} ${styles.split}`}>
        <div>
          <h2>Experience</h2>
          <p>JD, D.C. Bar, AIGP</p>
        </div>
        <div>
          <ul className={styles.roles}>
            {resume.experience.map((r) => (
              <li key={r.title}>
                <span>{r.period}</span>
                <span>
                  <strong>{r.title}</strong>
                  {r.org}
                </span>
              </li>
            ))}
          </ul>
          <Link to="/resume">See the full resume</Link>
        </div>
      </section>

      <section className={`${styles.section} ${styles.split}`}>
        <h2>Skills</h2>
        <dl className={styles.skills}>
          {skills.map((g) => (
            <div key={g.category}>
              <dt>{g.category}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
