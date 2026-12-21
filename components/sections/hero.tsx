import { ArrowDown, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { button, container, external, outline } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { profile } from "@/content/site";

export function Hero({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const [firstName, ...restName] = t.name.split(" ");
  // Per-language widths keep every line near-full when the bio is justified.
  const bioWidth = {
    en: "max-w-[31.25rem]",
    vi: "max-w-[28.25rem]",
    ja: "max-w-[29.25rem]",
  }[locale];

  return (
    <div>
      <div
        className={`${container} flex flex-col items-center py-20 text-center sm:py-28`}
      >
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          {t.greeting}
          {/* Japanese punctuation already carries its own space. */}
          {locale !== "ja" && " "}
          <span className="text-accent">{firstName}</span>{" "}
          {restName.join(" ")}
          {t.greetingSuffix}
        </h1>
        <p className="mt-4 text-base font-medium text-accent sm:text-lg">
          {t.role}
        </p>
        <p
          className={`mt-5 ${bioWidth} text-base leading-relaxed text-balance text-muted sm:text-lg sm:text-wrap sm:text-justify sm:[text-align-last:center]`}
        >
          {t.bio}
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
          <li className="flex items-center gap-2">
            <MapPin aria-hidden className="size-4 shrink-0" />
            {t.location}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-accent" />
            {t.status}
          </li>
        </ul>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#projects"
            className={`${button} bg-accent text-on-accent hover:opacity-90`}
          >
            {t.viewProjects}
            <ArrowDown aria-hidden className="size-4" />
          </a>
          <a href={profile.cv} {...external} className={outline}>
            <FileText aria-hidden className="size-4" />
            {t.cv}
          </a>
          <a href={profile.github} {...external} className={outline}>
            GitHub
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
