import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useSecrets } from "../secrets/SecretsProvider";
import styles from "./NotFound.module.css";

export default function NotFound() {
  const { pathname } = useLocation();
  const { discover } = useSecrets();

  useEffect(() => {
    discover("void");
  }, [discover]);

  return (
    <article className={styles.page}>
      <div className={styles.term}>
        <p className={styles.line}>
          <span className={styles.prompt}>$</span> cd {pathname}
        </p>
        <p className={styles.error}>
          bash: cd: {pathname}: No such file or directory
        </p>
        <p className={styles.line}>
          <span className={styles.prompt}>$</span> ls ./suggestions
        </p>
        <p className={styles.hint}>
          → 404. This page doesn’t exist. But the poking-around type usually
          enjoys{" "}
          <Link to="/top-secret" className={styles.secret}>
            /top-secret
          </Link>
          .
        </p>
        <p className={styles.line}>
          <span className={styles.prompt}>$</span>
          <span className={styles.cursor} />
        </p>
      </div>

      <Link to="/" className={styles.back}>
        <ArrowLeft size={16} /> Back home
      </Link>
    </article>
  );
}
