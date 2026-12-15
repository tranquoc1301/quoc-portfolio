"use client";

// Base UI Menu, styled with this site's tokens.
import { Menu as MenuPrimitive } from "@base-ui/react/menu";

export const Menu = MenuPrimitive.Root;
export const MenuTrigger = MenuPrimitive.Trigger;
export const MenuLinkItem = MenuPrimitive.LinkItem;
export const MenuRadioGroup = MenuPrimitive.RadioGroup;
export const MenuRadioItem = MenuPrimitive.RadioItem;

export const menuTrigger =
  "flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-full text-sm font-medium text-muted hover:bg-line/60 hover:text-fg data-popup-open:bg-line/60 data-popup-open:text-fg";
export const menuItem =
  "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm outline-none select-none data-highlighted:bg-line/60";

export function MenuContent({ children }: { children: React.ReactNode }) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner align="end" sideOffset={6} className="z-30">
        <MenuPrimitive.Popup className="min-w-44 rounded-xl border border-line bg-surface p-1 shadow-lg outline-none">
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}
