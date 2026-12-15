"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import {
  Menu,
  MenuContent,
  MenuLinkItem,
  MenuTrigger,
  menuItem,
  menuTrigger,
} from "@/components/ui/menu";

// Each language is named in itself, so it can be found from either version.
const languages = [
  { locale: "en", name: "English", icon: "english.svg" },
  { locale: "vi", name: "Tiếng Việt", icon: "vietnamese.svg" },
] as const;

export function LanguageMenu({
  label,
  current,
  suffix,
}: {
  label: string;
  current: "en" | "vi";
  suffix: string;
}) {
  return (
    <Menu modal={false}>
      <MenuTrigger aria-label={label} title={label} className={menuTrigger}>
        {current.toUpperCase()}
      </MenuTrigger>
      <MenuContent>
        {languages.map(({ locale, name, icon }) => (
          <MenuLinkItem
            key={locale}
            href={`/${locale}${suffix}`}
            hrefLang={locale}
            lang={locale}
            aria-current={locale === current ? "true" : undefined}
            closeOnClick
            className={menuItem}
          >
            <Image src={`/icons/${icon}`} alt="" width={16} height={16} className="size-4 object-contain" />
            {name}
            {locale === current && <Check aria-hidden className="ml-auto size-4 text-accent" />}
          </MenuLinkItem>
        ))}
      </MenuContent>
    </Menu>
  );
}
