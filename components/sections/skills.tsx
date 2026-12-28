import { connection } from "next/server";
import { Suspense } from "react";
import { Section } from "@/components/sections/section";
import { SkillsFilter } from "@/components/skills-filter";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { skills, spokenLanguages } from "@/content/site";

export function Skills({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <Section id="skills" title={t.nav.skills} text={t.skillsText}>
      <Suspense fallback={<div className="min-h-36" />}>
        <SkillGroups locale={locale} />
      </Suspense>
    </Section>
  );
}

async function SkillGroups({ locale }: { locale: Locale }) {
  // Render the selected group from the request URL before hydration.
  await connection();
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

  return <SkillsFilter label={t.filterLabel} allLabel={t.all} groups={groups} />;
}
