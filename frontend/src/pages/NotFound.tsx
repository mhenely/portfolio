import { Link } from "react-router-dom";
import { usePageTitle } from "../hooks/usePageTitle";
import styles from "./NotFound.module.css";

export default function NotFound() {
  usePageTitle("Page not found");

  return (
    <article className={styles.page}>
      <h1>This page doesn’t exist</h1>
      <p>The address may have changed, or the link may be wrong.</p>
      <Link className="button" to="/">
        Go to the home page
      </Link>
    </article>
  );
}
