import type { Metadata } from "next";
import { locales } from "@/content/i18n";
import { siteUrl } from "@/content/seo";
import { getLocale } from "@/lib/locale";
import { font, themeScript } from "../document";
import "../globals.css";

// Everything else belongs to a page: a layout's canonical URL would be inherited
// by every page that forgets to set its own.
export const metadata: Metadata = { metadataBase: new URL(siteUrl) };

export function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html
      lang={await getLocale()}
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
