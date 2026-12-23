import Link from "next/link";
import { LanguageMenu } from "@/components/language-menu";
import { SectionNav } from "@/components/section-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";

const homeSections = ["about", "projects", "skills", "contact"] as const;

export function SiteHeader({
  locale,
  page,
}: {
  locale: Locale;
  page: "home" | "experience";
}) {
  const t = dictionaries[locale];
  const suffix = page === "home" ? "" : `/${page}`;
  // Away from the home page, section links have to lead back to it.
  const base = page === "home" ? "" : `/${locale}`;
  const items = homeSections.map((id) => ({
    id: id as string,
    title: t.nav[id],
    href: `${base}#${id}`,
  }));
  items.splice(2, 0, {
    id: "experience",
    title: t.nav.experience,
    href: `/${locale}/experience`,
  });

  const [firstName] = t.name.split(" ");

  return (
    <>
      <a
        href={`#main-${page}`}
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-30 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2"
      >
        {t.skip}
      </a>

      <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur has-[[data-slot=section-nav-trigger][data-popup-open]]:bg-bg">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-x-1 px-5 py-2 sm:px-8 md:gap-x-4 md:py-2.5">
          <Link href={`/${locale}`} className="text-lg font-semibold tracking-tight">
            {firstName === "Trần" ? "Quốc" : "Quoc"}{" "}
            <span className="text-accent">Portfolio</span>
          </Link>
          <div className="order-last -mr-2 md:order-none md:mr-0 md:ml-auto">
            <SectionNav
              label={t.nav.label}
              items={items}
              current={page === "home" ? undefined : page}
            />
          </div>
          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <LanguageMenu label={t.language} current={locale} suffix={suffix} />
            <ThemeToggle label={t.theme} names={t.themeNames} />
          </div>
        </div>
      </header>
    </>
  );
}
