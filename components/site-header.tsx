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

      {/* The gutters match `container`, so from `sm` the bar lines up with the content. */}
      <header className="sticky top-2 z-20 mx-3 mt-2 rounded-full border border-line bg-surface/85 shadow-sm backdrop-blur has-[[data-slot=section-nav-trigger][data-popup-open]]:bg-surface sm:mx-8 md:top-3 md:mt-3 min-[64rem]:mx-auto min-[64rem]:max-w-[60rem]">
        <div className="flex items-center gap-x-1 py-1 pr-1.5 pl-5 md:gap-x-2 md:py-2 md:pr-2.5 lg:gap-x-4">
          <Link href={`/${locale}`} className="text-lg font-semibold tracking-tight whitespace-nowrap">
            {firstName === "Trần" ? "Quốc" : "Quoc"}{" "}
            <span className="text-accent">Portfolio</span>
          </Link>
          <div className="order-last md:order-none md:ml-auto">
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
