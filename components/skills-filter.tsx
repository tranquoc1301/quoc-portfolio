"use client";

import Image from "next/image";
import { useState } from "react";

// Logos that are written words: they need more of the tile to stay legible.
const wordmarks = new Set(["odoo.svg", "node.png", "mysql.svg"]);

type Group = {
  id: string;
  title: string;
  items: { name: string; icon: string }[];
};

export function SkillsFilter({
  label,
  allLabel,
  groups,
}: {
  label: string;
  allLabel: string;
  groups: Group[];
}) {
  const [active, setActive] = useState("all");
  const shown = groups
    .filter((g) => active === "all" || g.id === active)
    .flatMap((g) => g.items);

  return (
    <>
      <div
        role="group"
        aria-label={label}
        className="mb-8 flex flex-wrap justify-center gap-2"
      >
        {[{ id: "all", title: allLabel }, ...groups].map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={active === g.id}
            onClick={() => setActive(g.id)}
            className="cursor-pointer rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
          >
            {g.title}
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map(({ name, icon }) => (
          <li
            key={name}
            className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3 text-sm font-medium"
          >
            {/* White tile keeps dark logos visible in dark mode. */}
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white">
              <Image
                src={`/icons/${icon}`}
                alt=""
                width={36}
                height={36}
                className={`object-contain ${wordmarks.has(icon) ? "size-9" : "size-6"}`}
              />
            </span>
            {name}
          </li>
        ))}
      </ul>
    </>
  );
}
