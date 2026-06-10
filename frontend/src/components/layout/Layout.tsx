import { Outlet, useNavigate } from "react-router-dom";
import Nav from "./Nav";
import Footer from "./Footer";
import CommandPalette from "../CommandPalette";
import { useScrollManager } from "../../hooks/useScrollManager";
import { useKonami } from "../../hooks/useKonami";
import { useSecrets } from "../../secrets/SecretsProvider";
import styles from "./Layout.module.css";

export default function Layout() {
  useScrollManager();
  const navigate = useNavigate();
  const { discover } = useSecrets();

  useKonami(() => {
    discover("konami");
    navigate("/top-secret");
  });

  return (
    <div className={styles.shell}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main" className={styles.main}>
        <Outlet />
      </main>
      <Footer />
      <CommandPalette />
    </div>
  );
}
