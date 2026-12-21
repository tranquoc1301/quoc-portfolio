import { Section } from "@/components/sections/section";
import { SkillsFilter } from "@/components/skills-filter";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { skills, spokenLanguages } from "@/content/site";

export function Skills({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const groups = [
    ...(Object.keys(skills) as (keyof typeof skills)[]).map((id) => ({
      id: id as string,
      title: t.skillGroups[id],
      items: skills[id].map(([name, icon]) => ({ name, icon })),
    })),
    {
      id: "languages",
      title: t.skillGroups.languages,
      items: spokenLanguages.map(([id, icon]) => ({
        name: t.languageNames[id],
        icon,
      })),
    },
  ];

  return (
    <Section id="skills" title={t.nav.skills} text={t.skillsText}>
      <SkillsFilter label={t.filterLabel} allLabel={t.all} groups={groups} />
    </Section>
  );
}
