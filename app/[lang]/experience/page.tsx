import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { SiteHeader } from "@/components/site-header";
import { container } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import { isLocale } from "@/content/i18n";
import { pageMetadata } from "@/content/seo";
import { experience } from "@/content/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return pageMetadata({
    locale,
    path: "/experience",
    title: `${t.nav.experience} — ${t.name}`,
    description: t.experienceText,
  });
}

export default async function ExperiencePage() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return (
    <>
      <SiteHeader locale={locale} page="experience" />

      <main id="main-experience" className={`${container} py-8 sm:py-14`}>
        <h1 className="text-2xl font-semibold sm:text-3xl">
          {t.workExperience}
        </h1>

        <ol className="mt-6 sm:mt-10">
          {experience.map((job) => (
            <li
              key={job.company}
              className="group/job relative pb-12 last:pb-0 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-x-12 sm:pb-16"
            >
              {/* Timeline: a line down to the next job, and a dot level with this
                  one's logo. Phones show the dot only, to leave the width to the text. */}
              <span
                aria-hidden
                className="absolute top-7 -bottom-7 left-[10.4375rem] hidden w-0.5 bg-line sm:block sm:group-last/job:hidden"
              />
              <span
                aria-hidden
                className="absolute top-1.5 left-0 size-3 rounded-full bg-accent ring-4 ring-bg sm:top-[1.375rem] sm:left-[10.125rem]"
              />
              <p className="mb-3 pl-5 text-sm leading-6 font-semibold whitespace-nowrap text-muted sm:mb-0 sm:pt-4 sm:pl-0 sm:text-right">
                {job.period[locale]}
              </p>

              <article className="min-w-0">
                <div className="flex items-center gap-4">
                  {job.logo && (
                    // White backing keeps the dark lettering visible in dark mode.
                    <Image
                      src={job.logo}
                      alt=""
                      width={98}
                      height={64}
                      className="h-14 w-20 shrink-0 rounded-lg border border-line bg-tile object-contain p-1"
                    />
                  )}
                  <div className="min-w-0">
                    <h2 className="text-lg leading-snug font-semibold sm:text-xl">{job.company}</h2>
                    <p className="mt-0.5 text-sm text-muted sm:text-base">{job.role}</p>
                  </div>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <li key={tag} className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm">
                      {tag}
                    </li>
                  ))}
                </ul>
                {job.intro && (
                  <p className="mt-5 leading-relaxed text-pretty">
                    {job.intro[locale]}
                  </p>
                )}
                <dl className="mt-5 divide-y divide-line border-t border-line">
                  {job.points.map(({ label, text }) => (
                    <div
                      key={label.en}
                      className="py-3 leading-relaxed md:grid md:grid-cols-[9rem_1fr] md:gap-x-6"
                    >
                      <dt className="font-medium">{label[locale]}</dt>
                      <dd className="text-pretty text-muted">{text[locale]}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}
