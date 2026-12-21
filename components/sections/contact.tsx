import { ArrowUpRight, Code, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { CopyButton } from "@/components/copy-button";
import { Section } from "@/components/sections/section";
import { card, external } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { profile } from "@/content/site";

const channel = "flex min-w-0 flex-1 items-center gap-4 rounded-2xl p-4";

export function Contact({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <Section id="contact" title={t.nav.contact} text={t.contactText}>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-lg font-semibold">{t.channels}</h3>
          <ul className="mt-5 space-y-4">
            <li className={`${card} flex items-center gap-2 pr-3 hover:border-accent`}>
              <a href={`mailto:${profile.email}`} className={channel}>
                <ChannelText icon={<Mail aria-hidden className="size-5" />} title="Email" text={profile.email} />
              </a>
              <CopyButton
                value={profile.email}
                label={t.copy}
                doneLabel={t.copied}
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted hover:bg-line/60 hover:text-fg [&>span]:sr-only"
              />
            </li>
            <li className={`${card} hover:border-accent`}>
              <a href={profile.github} {...external} className={channel}>
                <ChannelText icon={<Code aria-hidden className="size-5" />} title="GitHub" text={profile.github.replace("https://", "")} />
                <ArrowUpRight aria-hidden className="ml-auto size-4 shrink-0 text-muted" />
              </a>
            </li>
            <li className={`${card} flex`}>
              <div className={channel}>
                <ChannelText icon={<MapPin aria-hidden className="size-5" />} title={t.locationLabel} text={t.location} />
              </div>
            </li>
          </ul>
        </div>
        <div className={`${card} p-6 sm:p-8`}>
          <h3 className="text-lg font-semibold">{t.leaveMessage}</h3>
          <ContactForm labels={t.contactForm} />
        </div>
      </div>
    </Section>
  );
}

function ChannelText({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-sm break-words text-muted">{text}</span>
      </span>
    </>
  );
}
