import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { SiteFooter } from "@/components/sections/site-footer";
import { Skills } from "@/components/sections/skills";
import { SiteHeader } from "@/components/site-header";
import { dictionaries } from "@/content/dictionaries";
import { defaultLocale, locales } from "@/content/i18n";
import { pageMetadata, personId, siteUrl } from "@/content/seo";
import { profile } from "@/content/site";
import { getLocale } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = dictionaries[locale];

  return pageMetadata({
    locale,
    title: t.homeTitle,
    description: t.metaDescription,
  });
}

export default async function Page() {
  const locale = await getLocale();
  const t = dictionaries[locale];
  const url = `${siteUrl}/${locale}`;
  const otherNames = new Set(locales.map((l) => dictionaries[l].name));
  otherNames.delete(t.name);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": `${url}#profile`,
          url,
          name: t.homeTitle,
          inLanguage: locale,
          mainEntity: {
            "@type": "Person",
            "@id": personId,
            name: t.name,
            alternateName: [...otherNames],
            jobTitle: t.role,
            description: t.metaDescription,
            url: `${siteUrl}/${defaultLocale}`,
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
            knowsAbout: ["Odoo", "Python", "React", "Next.js", "TypeScript"],
            knowsLanguage: ["vi", "en", "ja"],
          },
        }}
      />
      <SiteHeader locale={locale} page="home" />

      <main id="main-home">
        <Hero locale={locale} />
        <About locale={locale} />
        <Projects locale={locale} />
        <Skills locale={locale} />
        <Education locale={locale} />
        <Contact locale={locale} />
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
