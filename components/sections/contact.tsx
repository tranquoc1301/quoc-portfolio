import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm, ContactFormProvider } from "@/components/contact-form";
import { CopyButton } from "@/components/copy-button";
import { Section } from "@/components/sections/section";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { button, card, external } from "@/components/ui/styles";
import { dictionaries } from "@/content/dictionaries";
import type { Locale } from "@/content/i18n";
import { profile } from "@/content/site";

const channel = "flex min-w-0 flex-1 items-center gap-4 rounded-2xl p-3 sm:p-4";

export function Contact({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <Section id="contact" title={t.nav.contact} text={t.contactText}>
      <ContactFormProvider>
        <div className="grid grid-cols-1 items-start gap-3 sm:gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold max-sm:sr-only">{t.channels}</h3>
            <ul className="space-y-2 sm:mt-5 sm:space-y-4">
              <li className={`${card} flex items-center gap-2 pr-3 hover:border-accent`}>
                <a href={`mailto:${profile.email}`} className={channel}>
                  <ChannelText icon={<Mail aria-hidden className="size-6" />} title="Email" text={profile.email} />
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
                  <ChannelText icon={<Logo src="/icons/github.svg" className="bg-fg" />} title="GitHub" text={profile.github.replace("https://", "")} />
                  <ArrowUpRight aria-hidden className="ml-auto size-4 shrink-0 text-muted" />
                </a>
              </li>
              <li className={`${card} hover:border-accent`}>
                <a href={profile.linkedin} {...external} className={channel}>
                  <ChannelText icon={<Logo src="/icons/linkedin.svg" className="bg-linkedin" />} title="LinkedIn" text={profile.linkedin.replace("https://www.", "")} />
                  <ArrowUpRight aria-hidden className="ml-auto size-4 shrink-0 text-muted" />
                </a>
              </li>
            </ul>
          </div>
          <div className={`${card} hidden p-8 sm:block`}>
            <h3 className="text-lg font-semibold">{t.leaveMessage}</h3>
            <ContactForm labels={t.contactForm} />
          </div>
          {/* Phones: the form opens on demand, so the section stays short. */}
          <Dialog>
            <DialogTrigger
              className={`${button} w-full cursor-pointer bg-accent text-on-accent hover:opacity-90 sm:hidden`}
            >
              {t.leaveMessage}
            </DialogTrigger>
            <DialogContent closeLabel={t.close} keepMounted>
              <div className="p-5 sm:p-8">
                <DialogTitle className="pr-10">{t.leaveMessage}</DialogTitle>
                <ContactForm labels={t.contactForm} />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </ContactFormProvider>
    </Section>
  );
}

// The logo's shape filled with its brand color, adjusted for each theme.
function Logo({ src, className }: { src: string; className: string }) {
  return (
    <span
      aria-hidden
      className={`size-6 mask-contain mask-center mask-no-repeat ${className}`}
      style={{ maskImage: `url(${src})` }}
    />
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
      <span className="grid size-8 shrink-0 place-items-center text-accent">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-sm break-words text-muted">{text}</span>
      </span>
    </>
  );
}
