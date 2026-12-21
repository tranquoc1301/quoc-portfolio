import type { MetadataRoute } from "next";
import { locales } from "@/content/i18n";
import { languageUrls, pagePaths, siteUrl } from "@/content/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return pagePaths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: { languages: languageUrls(path, siteUrl) },
      priority: path === "" ? 1 : 0.7,
    })),
  );
}
