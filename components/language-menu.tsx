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
import { locales, type Locale } from "@/content/i18n";

// Each language is named in itself, so it can be found from either version.
const languages: Record<Locale, { name: string; icon: string }> = {
  en: { name: "English", icon: "english.svg" },
  vi: { name: "Tiếng Việt", icon: "vietnamese.svg" },
  ja: { name: "日本語", icon: "japanese.png" },
};

export function LanguageMenu({
  label,
  current,
  suffix,
}: {
  label: string;
  current: Locale;
  suffix: string;
}) {
  return (
    <Menu modal={false}>
      <MenuTrigger aria-label={label} title={label} className={menuTrigger}>
        {current.toUpperCase()}
      </MenuTrigger>
      <MenuContent>
        {locales.map((locale) => (
          <MenuLinkItem
            key={locale}
            href={`/${locale}${suffix}`}
            hrefLang={locale}
            lang={locale}
            aria-current={locale === current ? "true" : undefined}
            closeOnClick
            className={menuItem}
          >
            <Image src={`/icons/${languages[locale].icon}`} alt="" width={16} height={16} className="size-4 object-contain" />
            {languages[locale].name}
            {locale === current && <Check aria-hidden className="ml-auto size-4 text-accent" />}
          </MenuLinkItem>
        ))}
      </MenuContent>
    </Menu>
  );
}
