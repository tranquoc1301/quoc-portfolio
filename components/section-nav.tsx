"use client";

import { useEffect, useState } from "react";

/** Header links that mark the section currently being read. */
export function SectionNav({
  label,
  items,
  current,
}: {
  label: string;
  items: { id: string; title: string; href: string }[];
  /** Set on a standalone page, where scrolling does not change the mark. */
  current?: string;
}) {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    if (current) return;
    const update = () => {
      const atBottom =
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      // The last section whose top has passed the upper third of the screen.
      const passed = items.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= innerHeight / 3;
      });
      // Links to other pages have no element here, so they never match.
      setActive((atBottom ? items.at(-1) : passed.at(-1))?.id);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [items, current]);

  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap justify-center gap-1">
        {items.map(({ id, title, href }) => (
          <li key={id}>
            <a
              href={href}
              aria-current={(current ?? active) === id ? "true" : undefined}
              className="block rounded-full px-3 py-1.5 text-sm font-medium text-muted hover:text-fg aria-current:bg-accent aria-current:text-on-accent"
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
