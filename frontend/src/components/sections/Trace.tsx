import { trace } from "../../data/profile";
import styles from "./Trace.module.css";

/** Follows real requirements through to the work and how it's checked. */
export default function Trace() {
  return (
    <section className={styles.band} aria-labelledby="trace-title">
      <div className={styles.inner}>
        <h2 id="trace-title" className={styles.title}>
          From the requirement to the test
        </h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Project</th>
              <th scope="col">What’s required</th>
              <th scope="col">What I made</th>
              <th scope="col">How it’s checked</th>
            </tr>
          </thead>
          <tbody>
            {trace.map((row) => (
              <tr key={row.project}>
                <th scope="row">
                  {row.project}
                  <span className={styles.about}>{row.about}</span>
                </th>
                <td data-label="What’s required">{row.requirement}</td>
                <td data-label="What I made">{row.work}</td>
                <td data-label="How it’s checked">{row.check}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
