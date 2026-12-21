"use client";

import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { StatusMessage } from "@/components/status-message";
import { button } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import { isLocale, locales } from "@/content/i18n";

// Body of the pages that replace the root layout (global-not-found and
// global-error). They receive no params, but the proxy guarantees every URL
// starts with a locale, so the first path segment tells which language to show.
// The prerendered markup lists every language, so hydration must too; the
// language is narrowed in an effect once the component has mounted.
export function StatusView({
  kind,
  retry,
}: {
  kind: "notFound" | "error";
  retry?: () => void;
}) {
  const [first, setFirst] = useState<string>();
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setFirst(window.location.pathname.split("/")[1]),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  const locale = first !== undefined && isLocale(first) ? first : undefined;
  const shown = locale ? [locale] : locales;
  const action = "mt-6 cursor-pointer " + button + " bg-accent text-on-accent hover:opacity-90";
  const label = shown.map((l, i) => (
    <Fragment key={l}>
      {i > 0 && " / "}
      <span lang={l}>
        {kind === "notFound" ? dictionaries[l].notFound.home : dictionaries[l].error.retry}
      </span>
    </Fragment>
  ));

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-5 text-center sm:px-8">
      {shown.map((l) => (
        <StatusMessage
          key={l}
          lang={l}
          title={dictionaries[l][kind].title}
          text={dictionaries[l][kind].text}
        />
      ))}
      {kind === "notFound" ? (
        <Link href={locale ? `/${locale}` : "/"} className={action}>
          {label}
        </Link>
      ) : (
        <button type="button" onClick={() => retry?.()} className={action}>
          {label}
        </button>
      )}
    </main>
  );
}
