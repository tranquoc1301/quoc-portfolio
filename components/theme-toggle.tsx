"use client";

import { Moon, Sun } from "lucide-react";
import { useLayoutEffect } from "react";

const readTheme = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

export function ThemeToggle({ label }: { label: string }) {
  // React's dev remount clears the attribute set by the inline script.
  useLayoutEffect(() => {
    const saved = readTheme();
    if (saved) document.documentElement.dataset.theme = saved;
  }, []);

  function toggle() {
    const root = document.documentElement;
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid size-9 cursor-pointer place-items-center rounded-md text-muted hover:bg-line/60 hover:text-fg"
    >
      <Moon aria-hidden className="size-4 dark:hidden" />
      <Sun aria-hidden className="hidden size-4 dark:block" />
    </button>
  );
}
