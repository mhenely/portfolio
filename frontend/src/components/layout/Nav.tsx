import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { profile } from "../../data/profile";
import styles from "./Nav.module.css";

const sections = [
  { hash: "projects", label: "Projects" },
  { hash: "about", label: "About" },
  { hash: "skills", label: "Skills" },
  { hash: "contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link
          to="/"
          className={styles.brand}
          aria-label={`${profile.name} — home`}
        >
          <span className={styles.brandMark}>MH</span>
          <span className={styles.brandName}>{profile.name}</span>
        </Link>

        <nav className={styles.links} aria-label="Primary">
          {sections.map((s) => (
            <Link key={s.hash} to={`/#${s.hash}`} className={styles.link}>
              {s.label}
            </Link>
          ))}
          <button
            className={styles.cmdk}
            onClick={() =>
              window.dispatchEvent(new CustomEvent("palette:open"))
            }
            aria-label="Open command palette"
          >
            <span className={styles.cmdkKey}>⌘</span>
            <span className={styles.cmdkKey}>K</span>
          </button>
        </nav>

        <button
          className={styles.menuBtn}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className={styles.mobileMenu} aria-label="Mobile">
          {sections.map((s) => (
            <Link
              key={s.hash}
              to={`/#${s.hash}`}
              className={styles.mobileLink}
              onClick={() => setOpen(false)}
            >
              {s.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
