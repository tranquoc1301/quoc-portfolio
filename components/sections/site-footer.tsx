import { container } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-line">
      <p className={`${container} py-8 text-center text-sm text-muted`}>
        © {dictionaries[locale].name}
      </p>
    </footer>
  );
}
