import type { Metadata } from "next";
import { dictionaries } from "./dictionaries";
import { defaultLocale, locales, type Locale } from "./i18n";

// Production origin. Set NEXT_PUBLIC_SITE_URL to the custom domain; on Vercel
// the production URL is the fallback, and localhost keeps local builds working.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

// Pages that exist in every locale, relative to `/{locale}`.
export const pagePaths = ["", "/experience"] as const;

const ogLocales: Record<Locale, string> = {
  en: "en_US",
  vi: "vi_VN",
  ja: "ja_JP",
};

// hreflang map for one page, `x-default` pointing at the default locale.
export const languageUrls = (path: string, prefix = "") => ({
  ...Object.fromEntries(locales.map((l) => [l, `${prefix}/${l}${path}`])),
  "x-default": `${prefix}/${defaultLocale}${path}`,
});

export function pageMetadata({
  locale,
  path = "",
  title,
  description,
}: {
  locale: Locale;
  path?: (typeof pagePaths)[number];
  title: string;
  description: string;
}): Metadata {
  const url = `/${locale}${path}`;

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    // A page's openGraph replaces its parent's, so it is built in full here.
    openGraph: {
      type: "website",
      url,
      siteName: dictionaries[locale].name,
      title,
      description,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
