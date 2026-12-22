import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { button, container, external, outline } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { profile } from "@/content/site";

export function Hero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const [firstName, ...restName] = t.name.split(" ");
  // Per-language widths keep every line near-full when the bio is justified.
  const bioWidth = {
    en: "sm:max-w-[31.25rem]",
    vi: "sm:max-w-[28.25rem]",
    ja: "sm:max-w-[29.25rem]",
  }[locale];

  return (
    <div>
      <div
        className={`${container} flex flex-col items-center py-12 text-center sm:py-28`}
      >
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          {/* Japanese can break between any two characters, even inside a word. */}
          <span className={locale === "ja" ? "whitespace-nowrap" : undefined}>
            {t.greeting}
          </span>
          {/* Japanese punctuation already carries its own space. */}
          {locale !== "ja" && " "}
          <span className="whitespace-nowrap">
            <span className="text-accent">{firstName}</span>{" "}
            {restName.join(" ")}
            {t.greetingSuffix}
          </span>
        </h1>
        <p className="mt-4 text-base font-medium text-accent sm:text-lg">
          {t.role}
        </p>
        <p
          className={`mt-5 max-w-[21rem] text-[0.9375rem] leading-relaxed text-balance text-muted ${bioWidth} sm:text-lg sm:text-wrap sm:text-justify sm:[text-align-last:center]`}
        >
          {t.bio}
        </p>
        <ul className="mt-6 flex flex-col items-center gap-2 text-sm text-muted sm:flex-row sm:gap-6">
          <li className="flex items-center gap-2">
            <MapPin aria-hidden className="size-4 shrink-0" />
            {t.location}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-accent" />
            {t.status}
          </li>
        </ul>
        <div className="mt-8 grid w-full max-w-xs grid-cols-2 gap-3 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:justify-center">
          <a
            href="#projects"
            className={`${button} col-span-2 bg-accent text-on-accent hover:opacity-90`}
          >
            {t.viewProjects}
            <ArrowDown aria-hidden className="size-4" />
          </a>
          <a href={profile.github} {...external} className={`${outline} col-span-2`}>
            GitHub
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
