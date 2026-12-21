import { Code, Cpu, Music } from "lucide-react";
import { Section } from "@/components/sections/section";
import { card } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";

const interestIcons = [Code, Cpu, Music];

export function About({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <Section id="about" title={t.nav.about} text={t.about}>
      <ul className="grid gap-6 sm:grid-cols-3">
        {t.interests.map(([title, text], i) => {
          const Icon = interestIcons[i];
          return (
            <li key={title} className={`${card} p-6 text-center`}>
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-accent/10 text-accent">
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
