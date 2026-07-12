import MagneticLink from "@/components/MagneticLink";
import TiltCard from "@/components/TiltCard";
import CountUp from "@/components/CountUp";

const plans = [
  {
    name: "Starter",
    setup: "299€",
    monthly: "59€",
    popular: false,
    features: [
      "Site vitrine 5 pages",
      "Design sur template personnalisé",
      "Mobile responsive + SSL",
      "Hébergement + nom de domaine",
      "1 modification de contenu/mois",
      "SEO technique de base",
      "Support sous 48h",
    ],
  },
  {
    name: "Pro",
    setup: "599€",
    monthly: "89€",
    popular: true,
    features: [
      "Jusqu'à 10 pages",
      "Design sur-mesure",
      "Google My Business optimisé",
      "Rapport mensuel",
      "2 modifications de contenu/mois",
      "Support sous 24h",
    ],
  },
  {
    name: "Premium",
    setup: "990€",
    monthly: "139€",
    popular: false,
    features: [
      "Pages illimitées",
      "Fonctionnalités sur-mesure",
      "Rapport mensuel détaillé",
      "Modifications illimitées",
      "Support prioritaire sous 4h",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="offres" className="border-b border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-signal">
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
            §02 — TARIFS
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Choisissez votre formule
          </h2>
          <p className="mt-4 text-muted">
            Engagement 6 mois, puis mois par mois. Sans frais de résiliation.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <TiltCard
              key={plan.name}
              max={4}
              className={`relative flex flex-col rounded-sm border p-8 ${
                plan.popular
                  ? "border-signal bg-panel-2"
                  : "border-hairline bg-panel/50"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-8 rounded-sm bg-signal px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-ink">
                  Le plus populaire
                </span>
              )}
              <h3 className="font-display text-xl font-semibold text-paper">{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-2">
                <CountUp value={plan.setup} className="font-mono text-3xl font-medium text-paper" />
                <span className="text-sm text-muted">création</span>
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <CountUp value={plan.monthly} className="font-mono text-lg text-blueprint-soft" />
                <span className="text-sm text-muted">/mois</span>
              </div>

              <ul className="mt-7 flex-1 space-y-3 border-t border-hairline pt-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 font-mono text-[11px] text-muted">
                Mensualité inclut&nbsp;: hébergement &amp; support
              </p>

              <MagneticLink
                href="#contact"
                strength={0.2}
                className={`mt-6 w-full rounded-sm px-5 py-3 text-center font-mono text-sm uppercase tracking-wider transition-colors ${
                  plan.popular
                    ? "bg-signal text-ink hover:bg-signal-soft"
                    : "border border-hairline text-paper hover:border-blueprint-soft hover:text-blueprint-soft"
                }`}
              >
                Démarrer avec {plan.name}
              </MagneticLink>
              <p className="mt-3 text-center font-mono text-[11px] text-muted">
                Engagement 6 mois · TVA non applicable
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
