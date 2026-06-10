import { Link } from "react-router-dom";
import { profile } from "../../data/profile";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Hi, my name is</p>
          <h1 className={styles.name}>{profile.name}</h1>
          <p className={styles.role}>{profile.role}</p>
          <p className={styles.tagline}>{profile.tagline}</p>
          <div className={styles.cta}>
            <Link to="/#projects" className={styles.primary}>
              View my work
            </Link>
            <Link to="/#contact" className={styles.ghost}>
              Get in touch
            </Link>
          </div>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.term}>
            <div className={styles.termBar}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.termTitle}>bash</span>
            </div>
            <pre className={styles.termBody}>
              <code>
                <span className={styles.prompt}>$</span> whoami{"\n"}
                <span className={styles.out}>
                  → {profile.name.toLowerCase()}
                </span>
                {"\n"}
                <span className={styles.prompt}>$</span> cat role.txt{"\n"}
                <span className={styles.out}>
                  → {profile.role.toLowerCase()}
                </span>
                {"\n"}
                <span className={styles.prompt}>$</span> ./hire --me{"\n"}
                <span className={styles.out}>
                  → <span className={styles.available}>available</span>
                </span>
                <span className={styles.cursor} />
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
