import { Link } from "react-router-dom";
import { profile, resume, skills } from "../../data/profile";
import styles from "./Background.module.css";

export default function Background() {
  return (
    <section id="background" className={styles.section}>
      <h2 className={styles.title}>Background</h2>
      <div className={styles.columns}>
        <div className={styles.about}>
          {profile.about.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
        <div>
          <ul className={styles.roles}>
            {resume.experience.map((r) => (
              <li key={r.title}>
                <span className={styles.period}>{r.period}</span>
                <span>
                  <strong>{r.title}</strong>
                  <span className={styles.org}>{r.org}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link className={styles.more} to="/resume">
            See the full resume
          </Link>
        </div>
      </div>
      <dl className={styles.skills}>
        {skills.map((g) => (
          <div key={g.category}>
            <dt>{g.category}</dt>
            <dd>{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
