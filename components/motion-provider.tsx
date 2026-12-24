"use client";

import { LazyMotion, MotionConfig } from "motion/react";

const features = () =>
  import("@/components/motion-features").then((mod) => mod.default);

/** Wraps `m.*` elements. Until the features load, they render without animating. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={features} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
