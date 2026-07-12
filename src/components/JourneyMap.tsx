const journey = [
  {
    n: "01",
    title: "Vous cherchez un site pro sur Google",
    body: "80% des clients regardent en ligne avant d'appeler un artisan.",
  },
  {
    n: "02",
    title: "Vous comprenez l'offre en quelques secondes",
    body: "Prix clair, délai clair, aucune surprise cachée.",
  },
  {
    n: "03",
    title: "Vous vérifiez que c'est sérieux",
    body: "Des réalisations concrètes, un vrai avis client.",
  },
  {
    n: "04",
    title: "Vous comparez avant de choisir",
    body: "Face à une agence, WordPress ou Wix — en toute transparence.",
  },
  {
    n: "05",
    title: "Vous passez à l'action",
    body: "Formulaire ou email — réponse sous 24h.",
    final: true,
  },
];

export default function JourneyMap() {
  return (
    <section className="border-b border-hairline bg-panel/40">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-signal">Parcours</span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            De la recherche Google à la signature
          </h2>
        </div>

        <div className="relative mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div
            className="absolute left-0 right-0 top-6 hidden h-px bg-hairline lg:block"
            aria-hidden="true"
          />
          {journey.map((step) => (
            <div
              key={step.n}
              className={`relative rounded-2xl p-5 ${
                step.final ? "border border-signal bg-panel-2" : ""
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                  step.final
                    ? "border-signal bg-signal text-ink"
                    : "border-hairline bg-ink text-signal"
                }`}
              >
                {step.n}
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-paper">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.body}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Présents à chaque étape&nbsp;: formulaire de contact et email — réponse sous 24h.
        </p>
      </div>
    </section>
  );
}
