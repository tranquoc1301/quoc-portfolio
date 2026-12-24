import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { SiteFooter } from "@/components/sections/site-footer";
import { Skills } from "@/components/sections/skills";
import { SiteHeader } from "@/components/site-header";
import { dictionaries } from "@/content/dictionaries";
import { pageMetadata, siteUrl } from "@/content/seo";
import { profile } from "@/content/site";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = dictionaries[locale];

  return {
    ...pageMetadata({
      locale,
      title: `${t.name} — ${t.role}`,
      description: t.metaDescription,
    }),
    // Short in the browser tab; social previews keep the name and role.
    title: t.siteTitle,
  };
}

export default async function Page() {
  const locale = await getLocale();
  const t = dictionaries[locale];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: t.name,
          jobTitle: t.role,
          description: t.metaDescription,
          url: `${siteUrl}/${locale}`,
          sameAs: [profile.github, profile.linkedin],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Da Nang",
            addressCountry: "VN",
          },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Danang University of Science and Technology",
          },
          knowsLanguage: ["vi", "en", "ja"],
        }}
      />
      <SiteHeader locale={locale} page="home" />

      <main id="main-home">
        <Hero locale={locale} />
        <About locale={locale} />
        <Projects locale={locale} />
        <Skills locale={locale} />
        <Contact locale={locale} />
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
