"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import { X } from "lucide-react";

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;

// Mobile keyboards can shrink only the visual viewport. Keep both ends of
// the sheet reachable without interfering with pinch zoom.
function fitViewport(popup: HTMLDivElement | null) {
  const viewport = window.visualViewport;
  if (!popup || !viewport) return;
  const update = () => {
    if (viewport.scale !== 1) return;
    const { height, offsetTop } = viewport;
    popup.style.setProperty("--visible-height", `${height}px`);
    popup.style.setProperty("--keyboard", `${Math.max(0, window.innerHeight - height - offsetTop)}px`);
  };
  update();
  viewport.addEventListener("resize", update);
  viewport.addEventListener("scroll", update);
  return () => {
    viewport.removeEventListener("resize", update);
    viewport.removeEventListener("scroll", update);
  };
}

function DialogContent({
  className,
  closeLabel,
  heading,
  children,
  ...props
}: DialogPrimitive.Popup.Props & { closeLabel: string; heading: string }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        data-slot="dialog-overlay"
        className="fixed inset-0 z-40 bg-overlay/60 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0"
      />
      <DialogPrimitive.Popup
        ref={fitViewport}
        data-slot="dialog-content"
        className={cn(
          // A bottom sheet on phones, a centred window from sm up.
          "fixed inset-x-0 bottom-[var(--keyboard,0px)] z-50 max-h-[min(88dvh,var(--visible-height,100dvh))] flex w-full flex-col rounded-t-2xl border border-line bg-surface transition-[opacity,translate] duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 max-sm:data-ending-style:translate-y-10 max-sm:data-starting-style:translate-y-10 motion-reduce:transition-none sm:top-1/2 sm:right-auto sm:bottom-auto sm:left-1/2 sm:w-[calc(100%-2rem)] sm:max-w-2xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-xl",
          className,
        )}
        {...props}
      >
        <div className="flex shrink-0 items-center justify-between gap-2 pt-3 pr-2 pl-5 sm:pl-8">
          <DialogPrimitive.Title className="text-2xl font-semibold tracking-tight">
            {heading}
          </DialogPrimitive.Title>
          <DialogPrimitive.Close
            aria-label={closeLabel}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-line bg-surface transition-colors duration-150 hover:border-muted active:bg-line"
          >
            <X aria-hidden className="size-4" />
          </DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

export { Dialog, DialogContent, DialogTrigger };
