"use client";

import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSavedTheme } from "@/components/use-saved-theme";

const options = [
  ["light", Sun],
  ["dark", Moon],
  ["system", Monitor],
] as const;
type Theme = (typeof options)[number][0];

export function ThemeToggle({
  label,
  names,
}: {
  label: string;
  names: Record<Theme, string>;
}) {
  const [theme, setTheme] = useState<string>("system");

  useSavedTheme();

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
