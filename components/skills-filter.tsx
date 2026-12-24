"use client";

import { AnimatePresence, m } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { MotionProvider, motionReady } from "@/components/motion-provider";

// Logos that are written words: they need more of the tile to stay legible.
const wordmarks = new Set(["odoo.svg", "node.svg", "mysql.svg"]);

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
  const [fadeIn, setFadeIn] = useState(false);
  const shown = groups
    .filter((g) => active === "all" || g.id === active)
    .flatMap((g) => g.items);

  return (
    <>
      {/* Phones: every group in view, nothing to tap. */}
      <div className="space-y-5 sm:hidden">
        {groups.map((g) => (
          <div key={g.id}>
            <h3 className="mb-2 text-sm font-semibold text-muted">{g.title}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center gap-1.5 rounded-full border border-line bg-surface py-1 pr-2.5 pl-1 text-[0.8125rem]"
                >
                  <SkillIcon icon={item.icon} className="size-6 rounded-full" />
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        role="group"
        aria-label={label}
        className="mb-8 hidden flex-wrap justify-center gap-2 sm:flex"
      >
        {[{ id: "all", title: allLabel }, ...groups].map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={active === g.id}
            onClick={() => {
              setActive(g.id);
              setFadeIn(motionReady());
            }}
            className="cursor-pointer rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
          >
            {g.title}
          </button>
        ))}
      </div>
      <MotionProvider>
        {/* Relative: tiles on their way out are positioned against the list. */}
        <ul className="relative hidden grid-cols-3 gap-3 sm:grid lg:grid-cols-4">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map(({ name, icon }) => (
              <m.li
                key={name}
                layout="position"
                initial={fadeIn && { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3 text-sm font-medium"
              >
                <SkillIcon icon={icon} className="size-10 rounded-lg" />
                {name}
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      </MotionProvider>
    </>
  );
}

// White tile keeps dark logos visible in dark mode.
function SkillIcon({ icon, className }: { icon: string; className: string }) {
  const small = className.startsWith("size-6");
  const size = wordmarks.has(icon)
    ? small ? "size-5" : "size-9"
    : small ? "size-3.5" : "size-6";

  return (
    <span className={`grid shrink-0 place-items-center bg-tile ${className}`}>
      <Image
        src={`/icons/${icon}`}
        alt=""
        width={36}
        height={36}
        className={`object-contain ${size}`}
      />
    </span>
  );
}
