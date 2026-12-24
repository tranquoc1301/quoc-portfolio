"use client";

import { LazyMotion, MotionConfig } from "motion/react";

let ready = false;

const features = () =>
  // Below `sm` everything that animates is hidden, so phones skip the download.
  matchMedia("(min-width: 40rem)").matches
    ? import("@/components/motion-features").then((mod) => {
        ready = true;
        return mod.default;
      })
    : new Promise<never>(() => {});

/**
 * Whether the features have loaded. Check it before starting an element hidden:
 * without them, nothing would animate it back into view.
 */
export const motionReady = () => ready;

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
