"use client";

import { useEffect, useRef } from "react";

/** Fades its content up each time it scrolls back onto the screen. */
export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Hidden only once fully off screen, so visible content never blinks.
    const leave = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.style.opacity = "0";
    });
    const enter = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || el.style.opacity !== "0") return;
        el.style.opacity = "";
        el.animate(
          [{ opacity: 0, translate: "0 3rem" }, { opacity: 1, translate: "0 0" }],
          { duration: 700, easing: "ease-out" },
        );
      },
      // Waits until the content is clearly on screen. Pixels, because percentages
      // here resolve against the width, even for the bottom edge.
      { rootMargin: "0px 0px -96px 0px" },
    );
    leave.observe(el);
    enter.observe(el);

    return () => {
      leave.disconnect();
      enter.disconnect();
      el.style.opacity = "";
    };
  }, []);

  return (
    <div ref={ref} className="print:opacity-100!">
      {children}
    </div>
  );
}
