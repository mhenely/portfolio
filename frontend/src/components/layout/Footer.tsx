import { Link } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../icons/BrandIcons";
import { profile } from "../../data/profile";
import { useSecrets } from "../../secrets/SecretsProvider";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  const { count, total } = useSecrets();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.copy}>
          © {year} {profile.name}
        </span>

        <div className={styles.social}>
          {profile.github && (
            <a
              href={profile.github}
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <GithubIcon size={18} />
            </a>
          )}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedinIcon size={18} />
            </a>
          )}
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>

        {/* Secrets counter — only appears once the first one is found. */}
        {count > 0 && (
          <span
            className={styles.secrets}
            title="Easter eggs you've discovered"
          >
            secrets: {count}/{total}
          </span>
        )}

        {/* The subtle breadcrumb to /top-secret — for the curious. */}
        <Link
          to="/top-secret"
          className={styles.classified}
          aria-label="Classified"
        >
          <Lock size={13} />
          <span>classified</span>
        </Link>
      </div>
    </footer>
  );
}
