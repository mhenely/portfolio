import { Mail, Download } from "lucide-react";
import Section from "../ui/Section";
import { GithubIcon, LinkedinIcon } from "../icons/BrandIcons";
import { profile } from "../../data/profile";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <Section id="contact" index="04" title="Contact">
      <p className={styles.lead}>
        I’m open to roles, collaborations, and interesting problems. The fastest
        way to reach me is email — everything you need is right here.
      </p>

      <div className={styles.cards}>
        <a className={styles.card} href={`mailto:${profile.email}`}>
          <Mail size={22} className={styles.icon} aria-hidden="true" />
          <span className={styles.cardLabel}>Email</span>
          <span className={styles.cardValue}>{profile.email}</span>
        </a>

        {profile.linkedin && (
          <a
            className={styles.card}
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <LinkedinIcon size={22} className={styles.icon} />
            <span className={styles.cardLabel}>LinkedIn</span>
            <span className={styles.cardValue}>Connect with me</span>
          </a>
        )}

        {profile.github && (
          <a
            className={styles.card}
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon size={22} className={styles.icon} />
            <span className={styles.cardLabel}>GitHub</span>
            <span className={styles.cardValue}>See the code</span>
          </a>
        )}

        {profile.resumeUrl && (
          <a className={styles.card} href={profile.resumeUrl} download>
            <Download size={22} className={styles.icon} aria-hidden="true" />
            <span className={styles.cardLabel}>Resume</span>
            <span className={styles.cardValue}>Download PDF</span>
          </a>
        )}
      </div>
    </Section>
  );
}
