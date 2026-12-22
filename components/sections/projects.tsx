import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Section } from "@/components/sections/section";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  button,
  card,
  external,
  outline,
  textLink,
} from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { profile, projects } from "@/content/site";

type Project = (typeof projects)[number];

export function Projects({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <Section id="projects" title={t.nav.projects} text={t.projectsText}>
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <li
            key={project.link}
            className={`${card} flex flex-col overflow-hidden hover:border-accent`}
          >
            <div className="aspect-video border-b border-line">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title[locale]}
                  width={1280}
                  height={800}
                  loading="eager"
                  // The first screenshot is the largest contentful paint.
                  fetchPriority={index === 0 ? "high" : undefined}
                  sizes="(min-width: 768px) 30rem, 100vw"
                  className="size-full object-cover object-top"
                />
              ) : (
                // No screenshot yet: show the stack rather than a mock-up.
                <div
                  aria-hidden
                  className="flex size-full items-center justify-center gap-4 bg-accent/10"
                >
                  {project.icons?.map((icon) => (
                    <span
                      key={icon}
                      className="grid size-14 place-items-center rounded-2xl bg-white shadow-sm sm:size-16"
                    >
                      <Image
                        src={`/icons/${icon}`}
                        alt=""
                        width={32}
                        height={32}
                        className="size-8 object-contain"
                      />
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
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
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <Dialog>
          <DialogTrigger className={`${button} h-9 cursor-pointer bg-accent text-on-accent hover:opacity-90`}>
            {t.details}
            <span className="sr-only">: {project.title[locale]}</span>
          </DialogTrigger>
          <DialogContent closeLabel={t.close}>
            {project.image && (
              <Image
                src={project.image}
                alt={project.title[locale]}
                width={1200}
                height={675}
                sizes="(min-width: 768px) 42rem, 100vw"
                className="h-auto w-full border-b border-line"
              />
            )}
            <div className="p-6 sm:p-8">
              <DialogTitle className="pr-10">
                {project.title[locale]}
              </DialogTitle>
              <DialogDescription className="mt-3">
                {project.description[locale]}
              </DialogDescription>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-accent">
                {project.highlights[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-muted">
                {project.tags.join(", ")}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {project.demo && (
                  <a
                    href={project.demo}
                    {...external}
                    className={`${button} bg-fg text-bg hover:opacity-85`}
                  >
                    {t.demo}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                )}
                <a href={project.link} {...external} className={outline}>
                  {t.source}
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              </div>
            </div>
          </DialogContent>
        </Dialog>
        <a href={project.link} {...external} className={textLink}>
          {t.source}
          <span className="sr-only">: {project.title[locale]}</span>
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </>
  );
}
