import { Code, Cpu, Music } from "lucide-react";
import { Section } from "@/components/sections/section";
import { card } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";

const interests = [
  ["web", Code],
  ["hardware", Cpu],
  ["music", Music],
] as const;

export function About({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <Section id="about" title={t.nav.about} text={t.about}>
      <ul className="grid gap-3 sm:grid-cols-3 sm:gap-6">
        {interests.map(([id, Icon]) => (
          <li key={id} className={`${card} flex gap-4 p-4 sm:block sm:p-6 sm:text-center`}>
            <span className="grid size-11 shrink-0 place-items-center sm:mx-auto sm:size-12 rounded-full bg-accent/10 text-accent">
              <Icon aria-hidden className="size-5 sm:size-6" />
            </span>
            <div>
              <h3 className="font-semibold sm:mt-4">{t.interests[id].title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted sm:mt-2">
                {t.interests[id].text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
