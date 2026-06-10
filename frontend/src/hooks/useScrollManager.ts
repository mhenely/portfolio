import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Keeps scroll position sensible across client-side navigation:
 * - navigating to /#section scrolls that section into view
 * - navigating to a new page (no hash) scrolls to top
 */
export function useScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      // wait a frame so the target has rendered
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);
}
