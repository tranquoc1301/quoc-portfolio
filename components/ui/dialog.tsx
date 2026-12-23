"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { cn } from "cn";
import { X } from "lucide-react";

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;

function DialogContent({
  className,
  closeLabel,
  keepMounted,
  children,
  ...props
}: DialogPrimitive.Popup.Props & {
  closeLabel: string;
  /** Keeps what was typed inside while the dialog is closed. */
  keepMounted?: boolean;
}) {
  return (
    <DialogPrimitive.Portal keepMounted={keepMounted}>
      <DialogPrimitive.Backdrop
        data-slot="dialog-overlay"
        className="fixed inset-0 z-40 bg-overlay/60 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0"
      />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(
          // A bottom sheet on phones, a centred window from sm up.
          "fixed inset-x-0 bottom-0 z-50 max-h-[88dvh] w-full overflow-y-auto overscroll-contain rounded-t-2xl border border-line bg-surface transition data-ending-style:opacity-0 data-starting-style:opacity-0 max-sm:data-ending-style:translate-y-10 max-sm:data-starting-style:translate-y-10 motion-reduce:transition-none sm:top-1/2 sm:right-auto sm:bottom-auto sm:left-1/2 sm:w-[calc(100%-2rem)] sm:max-w-2xl sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-xl",
          className,
        )}
        {...props}
      >
        <div className="sticky top-0 z-10 flex h-0 justify-end">
          <DialogPrimitive.Close
            aria-label={closeLabel}
            className="mt-3 mr-3 grid size-9 cursor-pointer place-items-center rounded-md border border-line bg-surface hover:border-muted"
          >
            <X aria-hidden className="size-4" />
          </DialogPrimitive.Close>
        </div>
        {children}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-2xl font-semibold tracking-tight", className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("leading-relaxed text-muted", className)}
      {...props}
    />
  );
}

export { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger };
