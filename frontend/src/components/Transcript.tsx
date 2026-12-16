import styles from "./Transcript.module.css";

const lines = [
  { text: "All right, how’s everybody doing tonight?" },
  {
    text: "So I got flagged at security for a travel-size toothpaste.",
    picked: true,
  },
  { text: "The TSA agent held it up like it owed him money.", picked: true },
  { text: "Anyway. Who’s flying home this week?" },
];

/** Shows how BitBuilder's AI answers with line numbers instead of text. */
export default function Transcript() {
  return (
    <figure className={styles.figure}>
      <ol>
        {lines.map((l) => (
          <li key={l.text} className={l.picked ? styles.picked : undefined}>
            {l.text}
          </li>
        ))}
      </ol>
      <figcaption>
        <span>The AI’s entire answer</span>
        <strong>Joke 1: lines 2 to 3</strong>
        <small>Example transcript</small>
      </figcaption>
    </figure>
  );
}
