import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { SiteHeader } from "@/components/site-header";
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

      <main id="main-experience" className="mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-14">
        <h1 className="text-2xl font-semibold tracking-wide uppercase sm:text-3xl">
          {t.workExperience}
        </h1>

        {experience.map((job) => (
          <article key={job.company} className="mt-6 border-b border-accent/40 pb-6 sm:mt-8 sm:pb-8">
            <div className="flex items-center gap-4">
              {job.logo && (
                // White backing keeps the dark lettering visible in dark mode.
                <Image
                  src={job.logo}
                  alt=""
                  width={98}
                  height={64}
                  className="h-12 w-[4.6rem] shrink-0 rounded-lg border border-line bg-white object-contain p-1 sm:h-16 sm:w-24 sm:p-1.5"
                />
              )}
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold uppercase">
                  {job.company}
                </h2>
                <div className="mt-1 sm:flex sm:items-center sm:gap-3">
                  <p>{job.role}</p>
                  <span aria-hidden className="hidden h-px min-w-4 flex-1 bg-accent/40 sm:block" />
                  <p className="text-sm font-semibold whitespace-nowrap text-muted sm:text-base sm:text-fg">
                    {job.period[locale]}
                  </p>
                </div>
              </div>
            </div>

            {job.intro && (
              <p className="mt-4 leading-relaxed">{job.intro[locale]}</p>
            )}
            <ul className="mt-3 list-disc space-y-2 pl-5 sm:pl-6 leading-relaxed">
              {job.points[locale].map((point) => (
                <li key={point.text}>
                  {point.label && (
                    <strong className="font-semibold">{point.label}: </strong>
                  )}
                  {point.text}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </main>
    </>
  );
}
