"use client";

import { Fragment, useSyncExternalStore } from "react";
import { container, outline, primary } from "@/components/ui/styles";
import { useSavedTheme } from "@/components/use-saved-theme";
import { isLocale, locales, type Locale } from "@/content/i18n";
import { statusText } from "@/content/status";

// The URL does not change while one of these pages is shown.
const subscribe = () => () => {};

// The proxy adds a locale to every path, except to a missing file like /a/b.txt.
function urlLocale() {
  const first = location.pathname.split("/")[1];
  return isLocale(first) ? first : undefined;
}

/**
 * Body of the 404 and error pages, in the language of the URL. The 404 is
 * prerendered once for all URLs, so its HTML lists every language: hydration
 * has to match that, and React narrows it down right after.
 */
export function StatusView({
  kind,
  retry,
}: {
  kind: "notFound" | "error";
  retry?: () => void;
}) {
  useSavedTheme();
  const locale = useSyncExternalStore<Locale | undefined>(
    subscribe,
    urlLocale,
    () => undefined,
  );
  const shown = locale ? [locale] : locales;
  const label = (key: "retry" | "home") =>
    shown.map((l, i) => (
      <Fragment key={l}>
        {i > 0 && " / "}
        <span lang={l}>{statusText[l][key]}</span>
      </Fragment>
    ));

  return (
    <main
      className={`${container} flex min-h-screen flex-col items-center justify-center text-center`}
    >
      {shown.map((l) => (
        <div key={l} lang={l} className="py-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            {statusText[l][kind].title}
          </h1>
          <p className="mt-2 text-muted">{statusText[l][kind].text}</p>
        </div>
      ))}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {retry && (
          <button type="button" onClick={() => retry()} className={primary}>
            {label("retry")}
          </button>
        )}
        <a href={`/${locale ?? ""}`} className={retry ? outline : primary}>
          {label("home")}
        </a>
      </div>
    </main>
  );
}
