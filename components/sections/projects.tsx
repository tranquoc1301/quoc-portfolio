import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/sections/section";
import {
  card,
  external,
  outline,
  primary,
  tag,
  textLink,
} from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { projectPath } from "@/content/seo";
import { profile, projects, type Project } from "@/content/site";

export function Projects({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <Section id="projects" title={t.nav.projects} text={t.projectsText}>
      <ul className="grid gap-4 sm:gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.link}
            className={`${card} relative flex flex-col overflow-hidden transition-[border-color] duration-150 hover:border-accent focus-within:border-accent`}
          >
            <div className="aspect-video shrink-0 overflow-hidden border-b border-line">
              <Image
                src={project.preview.image}
                alt={project.imageAlt[locale]}
                sizes={project.preview.sizes}
                className={`relative left-1/2 h-auto max-w-none dark:brightness-90 ${project.preview.crop}`}
              />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <ProjectBody project={project} locale={locale} />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 text-center">
        <a href={profile.github} {...external} className={outline}>
          {t.moreOnGithub}
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </Section>
  );
}

function ProjectBody({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const t = dictionaries[locale];

  return (
    <>
      <h3 className="text-lg font-semibold">{project.title[locale]}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.description[locale]}
      </p>
      <ul className="mt-4 mb-5 flex flex-wrap gap-1.5">
        {project.tags.map((technology) => (
          <li key={technology} className={tag}>
            {technology}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        {/* The page is static, so prefetch all of it: it opens without a wait. */}
        <Link
          href={`/${locale}${projectPath(project.slug)}`}
          prefetch
          className={`${primary} after:absolute after:inset-0`}
        >
          {t.details}
          <span className="sr-only">: {project.title[locale]}</span>
        </Link>
        <a href={project.link} {...external} className={`${textLink} relative z-10`}>
          {t.source}
          <span className="sr-only">: {project.title[locale]}</span>
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </>
  );
}
