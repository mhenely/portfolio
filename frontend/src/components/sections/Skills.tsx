import Section from "../ui/Section";
import { skills } from "../../data/profile";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <Section id="skills" index="03" title="Skills">
      <div className={styles.grid}>
        {skills.map((group) => (
          <div key={group.category} className={styles.group}>
            <h3 className={styles.category}>{group.category}</h3>
            <ul className={styles.items}>
              {group.items.map((item) => (
                <li key={item} className={styles.chip}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
