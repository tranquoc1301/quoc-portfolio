import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { dictionaries } from "@/content/dictionaries";
import { isLocale, locales } from "@/content/i18n";
import { pageMetadata, siteUrl } from "@/content/seo";
import { font, themeScript } from "../document";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];

  return {
    metadataBase: new URL(siteUrl),
    ...pageMetadata({
      locale,
      title: `${t.name} — ${t.role}`,
      description: t.metaDescription,
    }),
    // Short in the browser tab; social previews keep the name and role.
    title: t.tabTitle,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await lang();
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      className={font.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-bg font-sans text-fg antialiased">
        {children}
      </body>
    </html>
  );
}
