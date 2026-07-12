import Reveal from "@/components/Reveal";

const steps = [
  {
    n: "01",
    icon: "📋",
    title: "Prise de contact",
    body: "Formulaire ou email — je comprends votre activité et vos besoins en 15 minutes.",
  },
  {
    n: "02",
    icon: "🌐",
    title: "Nom de domaine",
    body: "Je réserve et configure votre nom de domaine, inclus dans votre formule.",
  },
  {
    n: "03",
    icon: "🎨",
    title: "Design sur mesure",
    body: "Je conçois votre site autour de votre métier — pas un template générique recyclé.",
  },
  {
    n: "04",
    icon: "🛠️",
    title: "Développement",
    body: "Next.js, rapide et sécurisé. J'intègre vos textes et photos — sans WordPress, sans plugins.",
  },
  {
    n: "05",
    icon: "🔍",
    title: "SEO + Google Search Console",
    body: "Optimisation technique et connexion à Google dès la mise en ligne, pour être trouvé.",
  },
  {
    n: "06",
    icon: "🚀",
    title: "Mise en ligne",
    body: "Votre site est publié, hébergé, accessible 24h/24 — le tout en 7 jours.",
    final: true,
  },
];

export default function JourneyMap() {
  return (
    <section className="border-b border-hairline bg-panel/40">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-signal">Parcours</span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Comment je construis votre site
          </h2>
          <p className="mt-4 text-muted">
            Chaque étape est incluse — vous n&apos;avez rien à gérer de votre côté.
          </p>
        </div>

        <div className="relative mt-16">
          <div
            className="absolute left-6 top-0 hidden h-full w-px bg-hairline sm:block"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 70}>
                <div className="relative flex gap-5 sm:gap-6">
                  <span
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border text-xl ${
                      step.final ? "border-signal bg-signal text-ink" : "border-hairline bg-ink"
                    }`}
                  >
                    {step.icon}
                  </span>
                  <div
                    className={`flex-1 rounded-2xl border p-5 ${
                      step.final ? "border-signal bg-panel-2" : "border-hairline bg-ink/50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-signal">{step.n}</span>
                      <h3 className="font-display text-base font-semibold text-paper">{step.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Et après la livraison&nbsp;? Support et modifications inclus selon votre formule.
        </p>
      </div>
    </section>
  );
}
