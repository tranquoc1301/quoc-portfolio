// Centered message used by the error and not-found pages.
export function StatusMessage({
  title,
  text,
  lang,
}: {
  title: string;
  text: string;
  lang: string;
}) {
  return (
    <div lang={lang} className="py-3">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 text-muted">{text}</p>
    </div>
  );
}
