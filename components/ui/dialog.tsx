"use client";

// Based on the shadcn/ui Dialog (Base UI), restyled with this site's tokens.
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { X } from "lucide-react";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

export function DialogContent({
  closeLabel,
  children,
}: {
  closeLabel: string;
  children: React.ReactNode;
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-40 bg-black/60 transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <DialogPrimitive.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[88dvh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-line bg-surface transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0">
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
