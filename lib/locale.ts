import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale } from "@/content/i18n";

/** The locale in the URL. For Server Components only. */
export async function getLocale() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return locale;
}
