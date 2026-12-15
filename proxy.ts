import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, locales } from "@/content/i18n";

// The supported locale with the highest weight; ties keep the header order.
function preferredLocale(header: string | null) {
  const ranges = (header ?? "").split(",").map((part) => {
    const [tag, ...params] = part.split(";").map((v) => v.trim().toLowerCase());
    const q = params.find((v) => v.startsWith("q="));
    // "ja-JP" counts as "ja".
    return { language: tag.split("-")[0], q: q ? Number(q.slice(2)) : 1 };
  });
  const best = ranges
    .filter((r) => r.q > 0 && isLocale(r.language))
    .sort((a, b) => b.q - a.q)[0];
  return best && isLocale(best.language) ? best.language : defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const preferred = preferredLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals and files with an extension.
  matcher: ["/((?!_next|.*\\..*).*)"],
};
