import {
  ArrowDown,
  ArrowUpRight,
  Code,
  Cpu,
  FileText,
  Mail,
  MapPin,
  Music,
} from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { ContactForm } from "@/components/contact-form";
import { CopyButton } from "@/components/copy-button";
import { SkillsFilter } from "@/components/skills-filter";
import { SiteHeader } from "@/components/site-header";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { dictionaries } from "@/content/dictionaries";
import { isLocale } from "@/content/i18n";
import {
  profile,
  projects,
  skills,
  spokenLanguages,
} from "@/content/site";

const card = "rounded-2xl border border-line bg-surface";
const container = "mx-auto w-full max-w-5xl px-5 sm:px-8";
const button =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium";
const outline = `${button} border border-line bg-surface hover:border-muted`;
const textLink =
  "inline-flex items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline";
const channel = "flex min-w-0 flex-1 items-center gap-4 rounded-2xl p-4";
const external = { target: "_blank", rel: "noopener noreferrer" };

export default async function Page() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  const projectBody = (project: (typeof projects)[number]) => (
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
              <DialogTitle className="pr-10 text-2xl font-semibold tracking-tight">
                {project.title[locale]}
              </DialogTitle>
              <DialogDescription className="mt-3 leading-relaxed text-muted">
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

  const skillGroups = [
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
  const interestIcons = [Code, Cpu, Music];
  const [firstName, ...restName] = t.name.split(" ");
  // Per-language widths keep every line near-full when the bio is justified.
  const bioWidth = {
    en: "max-w-[31.25rem]",
    vi: "max-w-[28.25rem]",
    ja: "max-w-[29.25rem]",
  }[locale];

  return (
    <>
      <SiteHeader locale={locale} page="home" />

      <main id="main">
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

        <Section id="projects" title={t.nav.projects} text={t.projectsText}>
          <ul className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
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
                  {projectBody(project)}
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
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {text}
                  </p>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section id="skills" title={t.nav.skills} text={t.skillsText}>
          <SkillsFilter
            label={t.filterLabel}
            allLabel={t.all}
            groups={skillGroups}
          />
        </Section>

        <Section id="contact" title={t.nav.contact} text={t.contactText}>
          <div className="grid items-start gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold">{t.channels}</h3>
              <ul className="mt-5 space-y-4">
                <li className={`${card} flex items-center gap-2 pr-3 hover:border-accent`}>
                  <a href={`mailto:${profile.email}`} className={channel}>
                    <ChannelText icon={<Mail aria-hidden className="size-5" />} title="Email" text={profile.email} />
                  </a>
                  <CopyButton
                    value={profile.email}
                    label={t.copy}
                    doneLabel={t.copied}
                    className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted hover:bg-line/60 hover:text-fg [&>span]:sr-only"
                  />
                </li>
                <li className={`${card} hover:border-accent`}>
                  <a href={profile.github} {...external} className={channel}>
                    <ChannelText icon={<Code aria-hidden className="size-5" />} title="GitHub" text={profile.github.replace("https://", "")} />
                    <ArrowUpRight aria-hidden className="ml-auto size-4 shrink-0 text-muted" />
                  </a>
                </li>
                <li className={`${card} flex`}>
                  <div className={channel}>
                    <ChannelText icon={<MapPin aria-hidden className="size-5" />} title={t.locationLabel} text={t.location} />
                  </div>
                </li>
              </ul>
            </div>
            <div className={`${card} p-6 sm:p-8`}>
              <h3 className="text-lg font-semibold">{t.leaveMessage}</h3>
              <ContactForm labels={t.contactForm} />
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <p className={`${container} py-8 text-center text-sm text-muted`}>
          © {t.name}
        </p>
      </footer>
    </>
  );
}

function Section({
  id,
  title,
  text,
  children,
}: {
  id: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${container} scroll-mt-32 py-16 md:scroll-mt-16 sm:py-20`}
    >
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h2
          id={`${id}-title`}
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          {title}
        </h2>
        <p className="mt-3 leading-relaxed text-muted">{text}</p>
      </div>
      {children}
    </section>
  );
}

function ChannelText({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-sm break-words text-muted">{text}</span>
      </span>
    </>
  );
}
