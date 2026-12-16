import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./Home.module.css";

const governance = [
  {
    to: "/governance#assessment",
    title: "Assessing the AI in an app I built",
    text: "A risk assessment of AI transcription in an app for comedians. One finding: the AI could misquote the performer. Now it can’t write any text at all.",
  },
  {
    to: "/governance#paidright",
    title: "Turning lien law into deadlines",
    text: "Contractors generally have 75 days to claim a lien in Oregon and 90 in Washington. PaidRight works out the date for them.",
  },
  {
    to: "/governance#policy",
    title: "Writing AI policy for law firms",
    text: "A service I’m launching to help small and midsize firms review AI tools and set clear rules for using them.",
  },
];

function Tile({
  to,
  title,
  text,
  children,
}: {
  to: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <article className={styles.tile}>
      <div className={styles.visual} aria-hidden="true">
        {children}
      </div>
      <h3>
        <Link to={to}>{title}</Link>
      </h3>
      <p>{text}</p>
    </article>
  );
}

export default function Home() {
  usePageTitle();

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div>
          <h1>I review AI systems as an attorney and as an engineer.</h1>
          <p>
            I’m a D.C.-licensed attorney who also builds software. I focus on
            which AI tools an organization should use, and on what terms.
          </p>
          <div className={styles.actions}>
            <Link className="button" to="/governance">
              See my governance work
            </Link>
            <Link className="button quiet" to="/resume">
              Read my resume
            </Link>
          </div>
        </div>
        <img src={profile.photo} alt={profile.name} width={800} height={800} />
      </section>

      <section className={styles.does} aria-label="What I do">
        <div>
          <h2>Assess</h2>
          <p>
            I look at what an AI tool does, where the data goes, what the
            vendor’s terms allow and what happens when it’s wrong.
          </p>
        </div>
        <div>
          <h2>Write</h2>
          <p>
            I turn laws and frameworks such as the NIST AI RMF and ISO/IEC 42001
            into policies that people can follow.
          </p>
        </div>
        <div>
          <h2>Build</h2>
          <p>
            I design, build and test software, so I can check a claim about a
            system against how it works.
          </p>
        </div>
      </section>

      <section className={styles.work}>
        <h2>Selected work</h2>
        <ul className={styles.rows}>
          {governance.map((g) => (
            <li key={g.to}>
              <h3>
                <Link to={g.to}>{g.title}</Link>
              </h3>
              <p>{g.text}</p>
            </li>
          ))}
        </ul>
        <div className={styles.tiles}>
          <Tile
            to="/software"
            title="Software I’ve built"
            text="An app for stand-up comedians, and one that settles where to eat."
          >
            <div className={styles.phones}>
              <img src="/work/bitbuilder-map.jpg" alt="" />
              <img src="/work/bitbuilder-laughs.jpg" alt="" />
              <img src="/work/bitbuilder-stage.jpg" alt="" />
            </div>
          </Tile>
          <Tile
            to="/about#me-store"
            title="Get to know me"
            text="An online store stocked with the things I love."
          >
            <img className={styles.cover} src="/work/me-store.jpg" alt="" />
          </Tile>
        </div>
      </section>
    </div>
  );
}
