"use client";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cn } from "cn";

const DropdownMenu = MenuPrimitive.Root;
const DropdownMenuRadioGroup = MenuPrimitive.RadioGroup;

const item =
  "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm select-none transition-[background-color,color] duration-150 data-highlighted:bg-line/60 active:bg-line focus-visible:-outline-offset-2! data-disabled:cursor-default data-disabled:opacity-50";

function DropdownMenuTrigger({
  className,
  ...props
}: MenuPrimitive.Trigger.Props) {
  return (
    <MenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      className={cn(
        "flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-full text-sm font-medium text-muted transition-[background-color,color] duration-150 active:bg-line disabled:cursor-default disabled:opacity-50 hover:bg-line/60 hover:text-fg data-popup-open:bg-line/60 data-popup-open:text-fg",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuContent({ className, ...props }: MenuPrimitive.Popup.Props) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner align="end" sideOffset={14} className="z-30">
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "max-h-(--available-height) min-w-44 overflow-y-auto rounded-xl border border-line bg-surface p-1 shadow-lg outline-none transition-[translate,opacity] duration-200 data-starting-style:-translate-y-1 data-starting-style:opacity-0 data-ending-style:-translate-y-1 data-ending-style:opacity-0 motion-reduce:transition-none",
            className,
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

/** A panel as wide as `anchor` that slides out below it, over a dimmed page. */
function DropdownMenuPanel({
  className,
  anchor,
  ...props
}: MenuPrimitive.Popup.Props & Pick<MenuPrimitive.Positioner.Props, "anchor">) {
  return (
    <MenuPrimitive.Portal>
      {/* Both layers stay below the header (z-20), so its buttons keep working. */}
      <MenuPrimitive.Backdrop
        data-slot="dropdown-menu-overlay"
        className="fixed inset-0 z-10 bg-overlay/50 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none lg:hidden"
      />
      <MenuPrimitive.Positioner
        anchor={anchor}
        sideOffset={8}
        collisionPadding={8}
        className="z-10 w-(--anchor-width) lg:hidden"
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-panel"
          className={cn(
            "max-h-(--available-height) overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface p-2.5 shadow-lg outline-none transition-[translate,opacity] duration-200 data-ending-style:-translate-y-3 data-ending-style:opacity-0 data-starting-style:-translate-y-3 data-starting-style:opacity-0 motion-reduce:transition-none",
            className,
          )}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuLinkItem({
  className,
  ...props
}: MenuPrimitive.LinkItem.Props) {
  return (
    <MenuPrimitive.LinkItem
      data-slot="dropdown-menu-link-item"
      className={cn(item, className)}
      {...props}
    />
  );
}

function DropdownMenuRadioItem({
  className,
  ...props
}: MenuPrimitive.RadioItem.Props) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(item, className)}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuPanel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
};
