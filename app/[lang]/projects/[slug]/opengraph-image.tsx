import { locales } from "@/content/i18n";
import { projects } from "@/content/site";

// The page's own openGraph replaces the parent's, so the shared image is
// attached to this segment as well.
export { default, alt, size, contentType } from "../../opengraph-image";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map(({ slug }) => ({ lang, slug })));
}
