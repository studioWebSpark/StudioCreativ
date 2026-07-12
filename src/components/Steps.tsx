const steps = [
  {
    n: "01",
    icon: "📋",
    title: "Vous me contactez",
    body: "Formulaire rapide ou appel de 15 min. Je comprends votre activité et vos besoins.",
  },
  {
    n: "02",
    icon: "🛠️",
    title: "Je crée votre site",
    body: "Design, textes, mise en ligne. Vous n'avez rien à faire. Livraison en 7 jours.",
  },
  {
    n: "03",
    icon: "📞",
    title: "Votre site travaille pour vous",
    body: "Votre site est en ligne, référencé, maintenu. Vous recevez des appels.",
  },
];

export default function Steps() {
  return (
    <section className="border-b border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-signal">
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
            §03 — PROCESS
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Simple comme bonjour
          </h2>
        </div>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-3">
          <div
            className="absolute left-0 right-0 top-6 hidden h-px bg-hairline sm:block"
            aria-hidden="true"
          />
          {steps.map((s) => (
            <div key={s.n} className="relative bg-ink">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-signal">ÉTAPE {s.n}</span>
              </div>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-sm border border-hairline bg-panel text-xl">
                {s.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-paper">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
