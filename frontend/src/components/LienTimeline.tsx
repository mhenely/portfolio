import styles from "./LienTimeline.module.css";

// Counted from March 5, 2026.
const deadlines = [
  { law: "Oregon, ORS 87.035(1)", days: 75, date: "May 19" },
  { law: "Washington, RCW 60.04.091", days: 90, date: "June 3" },
];

/** A worked example of two states' lien deadlines. */
export default function LienTimeline() {
  return (
    <figure className={styles.figure}>
      <p>
        If the last day of work is <strong>March 5, 2026</strong>
      </p>
      <dl>
        {deadlines.map((d) => (
          <div key={d.law}>
            <dt>{d.law}</dt>
            <dd>
              <span style={{ width: `${(d.days / 90) * 70}%` }}>
                {d.days} days
              </span>
              <strong>{d.date}</strong>
            </dd>
          </div>
        ))}
      </dl>
      <figcaption>
        Simplified example. Oregon’s 75 days can start earlier, when
        construction is completed.
      </figcaption>
    </figure>
  );
}
