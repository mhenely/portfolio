import { useEffect } from "react";
import { profile } from "../data/profile";

/** Sets the browser tab title. Call with no argument on the home page. */
export function usePageTitle(page?: string) {
  useEffect(() => {
    document.title = page
      ? `${page} | ${profile.name}`
      : `${profile.name} | AI governance and software engineering`;
  }, [page]);
}
