import { profile } from "../../data/profile";
import styles from "./Footer.module.css";

/** Closing contact block, shared by every page. */
export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title}>Get in touch</h2>
          <a className={styles.email} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <ul className={styles.links}>
          {profile.linkedin && (
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          )}
          {profile.github && (
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
          )}
          <li>{profile.location}</li>
        </ul>
      </div>
    </footer>
  );
}
