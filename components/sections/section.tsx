import { Reveal } from "@/components/reveal";
import { container } from "@/components/ui/styles";

export function Section({
  id,
  title,
  text,
  children,
}: {
  id: string;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${container} scroll-mt-16 py-10 sm:py-20 md:scroll-mt-18`}
    >
      <Reveal>
        <div className="mx-auto mb-7 max-w-2xl sm:mb-10 text-center">
          <h2
            id={`${id}-title`}
            className="text-2xl font-semibold tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-[21rem] text-[0.9375rem] leading-relaxed text-balance text-muted sm:max-w-none sm:text-base">{text}</p>
        </div>
        {children}
      </Reveal>
    </section>
  );
}
