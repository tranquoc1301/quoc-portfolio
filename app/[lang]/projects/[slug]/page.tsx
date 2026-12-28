import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { SiteHeader } from "@/components/site-header";
import { card, container, external, outline, tag, textLink } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import { defaultLocale } from "@/content/i18n";
import { pageMetadata, personId, projectPath, siteUrl } from "@/content/seo";
import { projects } from "@/content/site";
import { getLocale } from "@/lib/locale";

type Props = PageProps<"/[lang]/projects/[slug]">;

// An unknown slug waits for its result instead of getting a shell with status
// 200, so it answers with a real 404.
export const ensureStatic = "navigation";

export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale();
  const project = await getProject(params);

  return pageMetadata({
    locale,
    path: projectPath(project.slug),
    title: project.metaTitle[locale],
    description: project.description[locale],
  });
}

export default async function ProjectPage({ params }: Props) {
  const locale = await getLocale();
  const project = await getProject(params);
  const t = dictionaries[locale];
  const path = projectPath(project.slug);
  const url = `${siteUrl}/${locale}${path}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          "@id": `${url}#project`,
          url,
          name: project.title[locale],
          description: project.description[locale],
          inLanguage: locale,
          codeRepository: project.link,
          keywords: project.tags,
          author: {
            "@type": "Person",
            "@id": personId,
            name: t.name,
            url: `${siteUrl}/${defaultLocale}`,
          },
        }}
      />
      <SiteHeader locale={locale} page="projects" path={path} />

      <main id="main-projects" className={`${container} py-8 sm:py-14`}>
        <div className="mx-auto max-w-2xl">
          <Link href={`/${locale}#projects`} className={textLink}>
            <ArrowLeft aria-hidden className="size-4" />
            {t.nav.projects}
          </Link>
          <article className={`${card} mt-5 overflow-hidden`}>
            <Image
              src={project.image}
              alt={project.imageAlt[locale]}
              sizes="(min-width: 768px) 42rem, 100vw"
              preload
              fetchPriority="high"
              className="h-auto w-full border-b border-line"
            />
            <div className="p-5 sm:p-8">
              <h1 className="text-2xl font-semibold tracking-tight">
                {project.title[locale]}
              </h1>
              <p className="mt-3 leading-relaxed text-muted">
                {project.description[locale]}
              </p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-accent">
                {project.highlights[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((technology) => (
                  <li key={technology} className={tag}>{technology}</li>
                ))}
              </ul>
              <a href={project.link} {...external} className={`${outline} mt-6`}>
                {t.source}
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
