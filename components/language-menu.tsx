"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useActiveSection } from "@/components/section-nav";
import { useSkillFilter } from "@/lib/home-url";
import { locales, type Locale } from "@/content/i18n";

// Each language is named in itself, so it can be found from either version.
const languages: Record<Locale, { name: string; icon: string }> = {
  en: { name: "English", icon: "english.svg" },
  vi: { name: "Tiếng Việt", icon: "vietnamese.svg" },
  ja: { name: "日本語", icon: "japanese.svg" },
};

type LanguageMenuProps = {
  label: string;
  current: Locale;
  suffix: string;
  skillIds: string[];
};

export function LanguageMenu({ label, current, suffix, skillIds }: LanguageMenuProps) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        aria-label={`${label}: ${current.toUpperCase()}`}
        title={label}
      >
        {current.toUpperCase()}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <LanguageLinks current={current} suffix={suffix} skillIds={skillIds} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function LanguageLinks({ current, suffix, skillIds }: Omit<LanguageMenuProps, "label">) {
  const section = useActiveSection();
  const skill = useSkillFilter(skillIds);
  const query = skill === "all" ? "" : `?skill=${skill}`;
  const hash = section ? `#${section}` : "";

  return locales.map((locale) => (
    <DropdownMenuLinkItem
      key={locale}
      href={`/${locale}${suffix || query + hash}`}
      hrefLang={locale}
      lang={locale}
      aria-current={locale === current ? "true" : undefined}
      closeOnClick
    >
      <Image src={`/icons/${languages[locale].icon}`} alt="" width={16} height={16} className="size-4 object-contain" />
      {languages[locale].name}
      {locale === current && <Check aria-hidden className="ml-auto size-4 text-accent" />}
    </DropdownMenuLinkItem>
  ));
}
