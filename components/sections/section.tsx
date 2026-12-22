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
      className={`${container} scroll-mt-32 py-16 md:scroll-mt-16 sm:py-20`}
    >
      <Reveal>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2
            id={`${id}-title`}
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-3 leading-relaxed text-muted">{text}</p>
        </div>
        {children}
      </Reveal>
    </section>
  );
}
