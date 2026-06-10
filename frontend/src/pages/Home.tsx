import styles from './Home.module.css'

/**
 * The single-page home. Each section is a placeholder for now and gets built
 * out in Phase 2. The ids are the scroll targets used by the nav.
 */
export default function Home() {
  return (
    <>
      <section id="top" className={styles.placeholder}>
        <p className={styles.tag}>hero</p>
        <h1>Hero — coming in Phase 2</h1>
      </section>

      <section id="projects" className={styles.placeholder}>
        <p className={styles.tag}>01 — projects</p>
        <h2>Projects</h2>
      </section>

      <section id="about" className={styles.placeholder}>
        <p className={styles.tag}>02 — about</p>
        <h2>About</h2>
      </section>

      <section id="skills" className={styles.placeholder}>
        <p className={styles.tag}>03 — skills</p>
        <h2>Skills</h2>
      </section>

      <section id="contact" className={styles.placeholder}>
        <p className={styles.tag}>04 — contact</p>
        <h2>Contact</h2>
      </section>
    </>
  )
}
