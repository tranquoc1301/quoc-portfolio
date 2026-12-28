import { useLayoutEffect } from "react";

const readTheme = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

/**
 * Applies the saved theme where the inline script in `<head>` has no effect:
 * it does not run when React renders the page in the browser (a 404 or an
 * error), and React's dev remount clears the attribute it sets.
 */
export function useSavedTheme() {
  useLayoutEffect(() => {
    const saved = readTheme();
    if (saved) document.documentElement.dataset.theme = saved;
  }, []);
}
