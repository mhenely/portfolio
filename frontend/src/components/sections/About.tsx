import { ShoppingBag, ExternalLink } from "lucide-react";
import Section from "../ui/Section";
import { profile } from "../../data/profile";
import styles from "./About.module.css";

export default function About() {
  return (
    <Section id="about" index="02" title="About">
      <div className={styles.grid}>
        <div className={styles.bio}>
          {profile.about.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <aside className={styles.storeCard}>
          <ShoppingBag
            size={22}
            className={styles.storeIcon}
            aria-hidden="true"
          />
          <h3 className={styles.storeTitle}>Want to really get to know me?</h3>
          <p className={styles.storeText}>
            I built a store where the products are my interests and the things
            that shaped me. Browse the collection.
          </p>
          {profile.storeUrl ? (
            <a
              className={styles.storeBtn}
              href={profile.storeUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={16} /> Browse the collection
            </a>
          ) : (
            <span className={styles.storeSoon}>Launching soon</span>
          )}
        </aside>
      </div>
    </Section>
  );
}
