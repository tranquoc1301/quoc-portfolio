import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { container, external, outline, primary } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { profile } from "@/content/site";

export function Hero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <div
      className={`${container} flex flex-col items-center py-12 text-center sm:pt-24 sm:pb-16`}
    >
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
        <span className="inline-block">{t.greeting}</span>
        {locale !== "ja" && " "}
        <span className="inline-block">
          {t.heroName.family}{" "}
          <span className="text-accent">{t.heroName.given}</span>
          {t.greetingSuffix}
        </span>
      </h1>
      <p className="mt-4 text-base font-medium text-fg sm:text-lg">
        {t.role}
      </p>
      <p className="mt-5 max-w-[21rem] text-[0.9375rem] leading-relaxed text-balance text-muted sm:max-w-[30rem] sm:text-lg">
        {t.bio}
      </p>
      <ul className="mt-6 flex flex-col items-center gap-2 text-sm text-muted sm:flex-row sm:gap-6">
        <li className="flex items-center gap-2">
          <MapPin aria-hidden className="size-4 shrink-0" />
          {t.location}
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-success" />
          {t.status}
        </li>
      </ul>
      <div className="mt-8 grid w-full max-w-xs grid-cols-2 gap-3 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:justify-center">
        <a href="#projects" className={`${primary} col-span-2`}>
          {t.viewProjects}
          <ArrowDown aria-hidden className="size-4" />
        </a>
        <a href={profile.github} {...external} className={`${outline} col-span-2`}>
          GitHub
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </div>
  );
}
