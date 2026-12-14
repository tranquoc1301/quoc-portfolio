"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyButton({
  value,
  label,
  doneLabel,
  className,
}: {
  value: string;
  label: string;
  doneLabel: string;
  className: string;
}) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return; // The address is printed above, so it can be selected by hand.
    }
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  }

  return (
    <button type="button" onClick={copy} className={className}>
      {done ? (
        <Check aria-hidden className="size-4" />
      ) : (
        <Copy aria-hidden className="size-4" />
      )}
      <span aria-live="polite">{done ? doneLabel : label}</span>
    </button>
  );
}
