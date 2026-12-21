import type { Metadata } from "next";
import { StatusView } from "@/components/status-view";
import { siteUrl } from "@/content/seo";
import { font, themeScript } from "./document";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "404",
};

// Handles every URL that matches no route. The root layout lives under the
// [lang] segment, so it cannot wrap this page and the locale is unknown here:
// StatusView reads it from the URL, and "/" redirects by Accept-Language.
export default function GlobalNotFound() {
  return (
    <html lang="en" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-bg font-sans text-fg antialiased">
        <StatusView kind="notFound" />
      </body>
    </html>
  );
}
