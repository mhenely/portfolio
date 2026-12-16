import { Link } from "react-router-dom";
import LienTimeline from "../components/LienTimeline";
import Transcript from "../components/Transcript";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./Section.module.css";

export default function Governance() {
  usePageTitle("Governance");

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Governance</h1>
        <p>
          Assessing AI systems, turning law into working software, and writing
          rules that people can follow.
        </p>
      </header>

      <section id="assessment" className={styles.section}>
        <h2>Assessing the AI in an app I built</h2>
        <div className={styles.context}>
          <div>
            <p>
              BitBuilder is an app I made for stand-up comedians. They write
              jokes in it, record their shows and look back at what worked.
            </p>
            <p>
              To save them from replaying a whole recording, the app uses AI to
              turn it into text and match each part to the joke they wrote.
              Anyone relying on that text needs to know it’s right, so I ran a
              formal risk assessment on my own app.
            </p>
            <p>Here are two of the risks I found, and what I did about them.</p>
          </div>
          <img
            src="/work/bitbuilder-map.jpg"
            alt="BitBuilder’s idea map, with joke topics branching out from “Airports”"
          />
          <img
            src="/work/bitbuilder-stage.jpg"
            alt="BitBuilder’s stage view, showing one joke and a running timer"
          />
        </div>

        <div className={styles.pair}>
          <div>
            <h3>Risk: the AI could misquote the performer</h3>
            <p>
              The screen promised “what you actually said,” but nothing stopped
              the AI from changing the words.
            </p>
          </div>
          <div>
            <h3>Fix: the AI no longer writes any text</h3>
            <p>
              It picks line numbers, and the app copies those lines from its own
              transcript. It can still pick the wrong lines, but it can’t invent
              a quote.
            </p>
          </div>
        </div>
        <Transcript />
        <div className={styles.pair}>
          <div>
            <h3>Risk: long recordings failed without warning</h3>
            <p>
              If the AI’s answer was cut off, the app told the comedian that
              nothing had matched.
            </p>
          </div>
          <div>
            <h3>Fix: an incomplete answer counts as a failure</h3>
            <p>
              The app now reports the problem, and the shorter answers make a
              cut-off far less likely.
            </p>
          </div>
        </div>
        <Link to="/projects/bitbuilder-ai-risk-assessment">
          Read about the assessment
        </Link>
      </section>

      <section id="paidright" className={`${styles.section} ${styles.split}`}>
        <div>
          <h2>Turning a statute into a date</h2>
          <p>
            Contractors who aren’t paid can claim a lien on the property, but
            only if they file in time. PaidRight, an app I’m building with a
            collaborator, works out those deadlines in Oregon and Washington.
            Its rules are tested against 6,480 scenarios.
          </p>
        </div>
        <LienTimeline />
      </section>

      <section id="policy" className={`${styles.section} ${styles.split}`}>
        <div>
          <h2>Writing policy people can follow</h2>
          <p>
            I’m launching a service that helps small and midsize law firms
            review AI tools and write policies for using them. It is consulting
            and does not include legal advice or representation.
          </p>
        </div>
        <figure className={styles.clause}>
          <blockquote>
            Lawyers and staff may enter client information into an AI tool only
            after the firm has approved that tool for that use.
          </blockquote>
          <figcaption>Sample policy clause</figcaption>
        </figure>
      </section>
    </div>
  );
}
