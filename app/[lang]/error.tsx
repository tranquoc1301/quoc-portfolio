"use client"; // Error boundaries must be Client Components

import { useParams } from "next/navigation";
import { StatusMessage } from "@/components/status-message";
import { button, outline } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import { defaultLocale, isLocale } from "@/content/i18n";

export default function Error({ retry }: { retry: () => void }) {
  const { lang } = useParams<{ lang: string }>();
  const locale = isLocale(lang) ? lang : defaultLocale;
  const t = dictionaries[locale];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center px-5 text-center sm:px-8">
      <StatusMessage lang={locale} title={t.error.title} text={t.error.text} />
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className={`${button} cursor-pointer bg-accent text-on-accent hover:opacity-90`}
        >
          {t.error.retry}
        </button>
        <a href={`/${locale}`} className={outline}>
          {t.notFound.home}
        </a>
      </div>
    </main>
  );
}
