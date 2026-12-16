import { Link } from "react-router-dom";
import { profile } from "../../data/profile";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div>
        <h1 className={styles.title}>
          I’m a <span className={styles.keep}>D.C.-licensed</span> attorney and
          a software engineer working in <mark>AI governance</mark>.
        </h1>
        <p className={styles.intro}>{profile.intro}</p>
        <div className={styles.actions}>
          <Link className="button" to="/resume">
            Read my resume
          </Link>
          <a className="button quiet" href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>
      </div>
      <div className={styles.side}>
        <img
          className={styles.photo}
          src={profile.photo}
          alt={profile.name}
          width={800}
          height={800}
        />
        <ul className={styles.credentials} aria-label="Credentials">
          {profile.credentials.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
