import type { ReactNode } from "react";
import styles from "./Section.module.css";

interface SectionProps {
  id: string;
  /** zero-padded index shown in the mono kicker, e.g. "01" */
  index: string;
  title: string;
  children: ReactNode;
}

/** A page section with a consistent monospace kicker + heading. */
export default function Section({ id, index, title, children }: SectionProps) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <span className={styles.kicker}>
            {index} <span className={styles.dash}>—</span> {title.toLowerCase()}
          </span>
          <h2 className={styles.title}>{title}</h2>
        </header>
        {children}
      </div>
    </section>
  );
}
