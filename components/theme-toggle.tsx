"use client";

import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const options = [
  ["light", Sun],
  ["dark", Moon],
  ["system", Monitor],
] as const;
type Theme = (typeof options)[number][0];

const readTheme = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

export function ThemeToggle({
  label,
  names,
}: {
  label: string;
  names: Record<Theme, string>;
}) {
  const [theme, setTheme] = useState<string>("system");

  // React's dev remount clears the attribute set by the inline script.
  useLayoutEffect(() => {
    const saved = readTheme();
    if (saved) document.documentElement.dataset.theme = saved;
  }, []);

  function select(next: Theme) {
    setTheme(next);
    const root = document.documentElement;
    // Without the attribute, CSS follows the OS setting.
    if (next === "system") delete root.dataset.theme;
    else root.dataset.theme = next;
    try {
      if (next === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <DropdownMenu
      modal={false}
      onOpenChange={(open) => {
        if (open) setTheme(document.documentElement.dataset.theme ?? "system");
      }}
    >
      <DropdownMenuTrigger aria-label={label} title={label}>
        <Sun aria-hidden className="size-4 dark:hidden" />
        <Moon aria-hidden className="hidden size-4 dark:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={theme} onValueChange={select}>
          {options.map(([value, Icon]) => (
            <DropdownMenuRadioItem key={value} value={value} closeOnClick>
              <Icon aria-hidden className="size-4" />
              {names[value]}
              {value === theme && <Check aria-hidden className="ml-auto size-4 text-accent" />}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
