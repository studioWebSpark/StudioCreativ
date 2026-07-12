export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mx-auto max-w-2xl px-6 py-20">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-paper">{title}</h1>
        {updated && <p className="mt-2 text-xs text-muted">{updated}</p>}
        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted [&_h2]:font-display [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-paper [&_p]:mt-2 [&_a]:text-signal [&_a:hover]:text-blueprint-soft">
          {children}
        </div>
      </div>
    </section>
  );
}
