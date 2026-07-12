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
          <span className="text-sm font-semibold uppercase tracking-widest text-signal">Process</span>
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
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-hairline bg-panel text-xl">
                {s.icon}
              </div>
              <span className="mt-4 block text-sm font-semibold text-signal">{s.n}</span>
              <h3 className="mt-1 font-display text-lg font-semibold text-paper">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
