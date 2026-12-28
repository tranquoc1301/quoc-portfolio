"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import Image from "next/image";
import { MotionProvider, motionReady } from "@/components/motion-provider";
import { selectSkill, useSkillFilter } from "@/lib/home-url";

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
  const active = useSkillFilter(groups.map(({ id }) => id));
  const reduceMotion = useReducedMotion();

  const shown = groups
    .filter(({ id }) => active === "all" || active === id)
    .flatMap(({ items }) => items);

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
                  <SkillIcon icon={item.icon} small />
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
            value={g.id}
            aria-pressed={active === g.id}
            onClick={() => selectSkill(g.id)}
            className="min-h-11 cursor-pointer rounded-full border border-input-border bg-surface px-4 text-sm font-medium transition-[background-color,border-color,color,scale] duration-150 hover:border-accent hover:text-accent active:scale-95 aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent aria-pressed:hover:text-on-accent motion-reduce:active:scale-100"
          >
            {g.title}
          </button>
        ))}
      </div>
      <MotionProvider>
        {/* Exiting tiles are positioned relative to the grid. */}
        <ul className="relative hidden grid-cols-3 gap-3 sm:grid lg:grid-cols-4">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map(({ name, icon }) => (
              <m.li
                key={name}
                layout="position"
                initial={!reduceMotion && motionReady() && { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reduceMotion ? { duration: 0 } : undefined}
                className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3 text-sm font-medium"
              >
                <SkillIcon icon={icon} />
                {name}
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      </MotionProvider>
    </>
  );
}

// A light tile keeps dark logos visible in dark mode.
function SkillIcon({ icon, small }: { icon: string; small?: boolean }) {
  const wordmark = wordmarks.has(icon);
  const [tile, logo] = small
    ? wordmark
      ? ["h-7 w-9 rounded-lg", "h-7 w-8"]
      : ["size-7 rounded-full", "size-4"]
    : ["size-10 rounded-lg", wordmark ? "size-9" : "size-6"];

  return (
    <span className={`grid shrink-0 place-items-center bg-tile ${tile}`}>
      <Image
        src={`/icons/${icon}`}
        alt=""
        width={36}
        height={36}
        className={`object-contain ${logo}`}
      />
    </span>
  );
}
