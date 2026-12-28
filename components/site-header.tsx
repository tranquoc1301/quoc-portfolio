import Link from "next/link";
import { LanguageMenu } from "@/components/language-menu";
import { LogoMark } from "@/components/logo-mark";
import { SectionNav, type NavId } from "@/components/section-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { dictionaries } from "@/content/dictionaries";
import { skills } from "@/content/site";
import type { Locale } from "@/content/i18n";

// In display order. All but "experience" are sections of the home page.
const navIds: NavId[] = ["about", "projects", "experience", "skills", "education", "contact"];

export function SiteHeader({
  locale,
  page,
  path = page === "home" ? "" : `/${page}`,
}: {
  locale: Locale;
  page: "home" | "experience" | "projects";
  /** Path after the locale, kept when the language changes. */
  path?: string;
}) {
  const t = dictionaries[locale];
  // Away from the home page, section links have to lead back to it.
  const base = page === "home" ? "" : `/${locale}`;
  const items = navIds.map((id) => ({
    id,
    title: t.nav[id],
    href: id === "experience" ? `/${locale}/${id}` : `${base}#${id}`,
  }));
  const [firstWord, secondWord] = t.siteTitle.split(" ");

  return (
    <>
      <a
        href={`#main-${page}`}
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-30 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2"
      >
        {t.skip}
      </a>

      {/* The gutters match `container`, so from `sm` the bar lines up with the content. */}
      <header className="sticky top-2 z-20 mx-3 mt-2 rounded-full border border-line bg-surface/85 shadow-sm backdrop-blur has-[[data-slot=section-nav-trigger][data-popup-open]]:bg-surface sm:mx-8 lg:top-3 lg:mt-3 min-[64rem]:mx-auto min-[64rem]:max-w-[60rem]">
        <div className="flex items-center gap-x-1 py-1 pr-1.5 pl-5 lg:py-2 lg:pr-2.5 lg:gap-x-4">
          <Link href={`/${locale}`} className="flex min-h-11 items-center gap-1.5 rounded-full transition-opacity duration-150 hover:opacity-85 active:opacity-75 max-sm:-ml-2 max-sm:size-11 max-sm:justify-center text-lg font-semibold tracking-tight whitespace-nowrap">
            <LogoMark className="size-7 shrink-0 sm:size-5.5" />
            {/* Phones show the mark alone; the name stays for screen readers. */}
            <span className="max-sm:sr-only">
              {firstWord} <span className="text-accent">{secondWord}</span>
            </span>
          </Link>
          <SectionNav
            label={t.nav.label}
            items={items}
            current={page === "home" ? undefined : page}
          >
            <div className="ml-auto flex items-center gap-1 lg:ml-0">
              <LanguageMenu
                label={t.language}
                current={locale}
                suffix={path}
                skillIds={[...Object.keys(skills), "languages"]}
              />
              <ThemeToggle label={t.theme} names={t.themeNames} />
            </div>
          </SectionNav>
        </div>
      </header>
    </>
  );
}
