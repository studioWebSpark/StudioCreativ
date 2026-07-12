const items = [
  {
    icon: "🌐",
    title: "Hébergement + domaine",
    body: "Votre site reste en ligne 24h/24, votre nom de domaine est renouvelé automatiquement.",
  },
  {
    icon: "🔒",
    title: "Maintenance technique",
    body: "Mises à jour de sécurité, surveillance des performances, correction de bugs. Vous ne touchez à rien.",
  },
  {
    icon: "✏️",
    title: "Modifications incluses",
    body: "Nouveaux tarifs, horaires, photos de chantier — je m'en occupe selon votre formule.",
  },
  {
    icon: "💬",
    title: "Support réactif",
    body: "Une question, un problème ? Je réponds sous 24h.",
  },
];

export default function WhatYouPay() {
  return (
    <section className="border-b border-hairline bg-panel/40">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-2xl font-semibold text-paper sm:text-3xl">
          Ce que vous payez chaque mois
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.title}>
              <span className="text-xl">{it.icon}</span>
              <h3 className="mt-3 font-display text-base font-semibold text-paper">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-2xl text-sm text-muted">
          Pas de grosse facture d&apos;un coup. Vous payez comme un abonnement téléphone — sauf que là c&apos;est votre outil commercial qui tourne en permanence pour vous.
        </p>
      </div>
    </section>
  );
}
