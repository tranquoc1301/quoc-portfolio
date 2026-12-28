import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/sections/section";
import { textLink } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { projectPath } from "@/content/seo";
import { education, projects } from "@/content/site";

export function Education({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <Section id="education" title={t.nav.education} text={t.education.text}>
      <ol className="mx-auto max-w-3xl divide-y divide-line">
        {education.map(({ name, logo, period, major, results }) => (
          <li key={logo} className="py-6 first:pt-0 last:pb-0 sm:py-8">
            <div className="flex items-center gap-4">
              {/* White backing in both themes, like the other logos. */}
              <Image
                src={logo}
                alt=""
                width={48}
                height={48}
                className="size-12 shrink-0 self-start rounded-lg bg-tile object-contain p-0.5"
              />
              <div className="min-w-0 flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <h3 className="leading-snug font-semibold sm:text-lg">{name[locale]}</h3>
                  {major && <p className="mt-0.5 text-sm text-muted">{major[locale]}</p>}
                </div>
                <p className="mt-0.5 shrink-0 text-sm text-muted">{period}</p>
              </div>
            </div>
            {results && (
              <dl className="mt-7 grid grid-cols-2 gap-x-4 gap-y-6 sm:mt-9 sm:grid-cols-4">
                {results.map(({ label, value, outOf, project }) => (
                  // The label comes first in the HTML, the number first on screen.
                  <div key={value} className="flex flex-col items-start">
                    <dt className="order-1 mt-1 text-sm text-muted">{label?.[locale] ?? t.education.thesis}</dt>
                    <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">
                      {value}
                      {outOf && (
                        <span className="text-base font-normal tracking-normal text-muted">
                          /{outOf}
                        </span>
                      )}
                    </dd>
                    {project && (
                      <dd className="order-2">
                        <Link
                          href={`/${locale}${projectPath(project)}`}
                          className={`${textLink} py-1.5`}
                        >
                          {projects.find(({ slug }) => slug === project)?.title[locale]}
                          <ArrowRight aria-hidden className="size-4" />
                        </Link>
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
