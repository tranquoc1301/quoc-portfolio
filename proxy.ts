import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/content/i18n";

// The supported locale with the highest weight; ties keep the header order.
function preferredLocale(header: string | null) {
  const ranges = (header ?? "").split(",").map((part) => {
    const [tag, ...params] = part.split(";").map((v) => v.trim().toLowerCase());
    const q = params.find((v) => v.startsWith("q="));
    // "ja-JP" counts as "ja".
    return { language: tag.split("-")[0], q: q ? Number(q.slice(2)) : 1 };
  });
  return (
    ranges
      .filter((r) => r.q > 0)
      .sort((a, b) => b.q - a.q)
      .map((r) => r.language)
      .find(isLocale) ?? defaultLocale
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Only true for a locale that is missing from the matcher below.
  if (isLocale(pathname.split("/")[1])) return;

  const preferred = preferredLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, files with an extension, and URLs that already have a
  // locale: those pages are static, and running the proxy first only delays them.
  // Next.js needs a literal here, so list the locales by hand.
  matcher: ["/((?!_next|(?:en|vi|ja)(?:/|$)|.*\\..*).*)"],
};
