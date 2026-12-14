import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/content/site";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const preferred = request.headers.get("accept-language")?.startsWith("vi")
    ? "vi"
    : defaultLocale;
  const url = request.nextUrl.clone();
  url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals and files with an extension.
  matcher: ["/((?!_next|.*\\..*).*)"],
};
