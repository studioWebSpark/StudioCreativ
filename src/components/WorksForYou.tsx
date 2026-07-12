const stats = [
  { value: "Plusieurs centaines €", label: "Valeur d'un nouveau client" },
  { value: "Dès 59€/mois", label: "Coût mensuel du site" },
  { value: "Souvent le 1ᵉʳ mois", label: "ROI dès le premier contact" },
];

export default function WorksForYou() {
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-panel/40">
      <div className="blueprint-grid-fine pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
              Un site qui travaille pour vous,
              <br />
              <span className="text-blueprint-soft">même la nuit.</span>
            </h2>
            <p className="mt-5 max-w-md text-muted">
              Votre site répond à vos clients 24h/24, même quand vous êtes sur un chantier. Un seul appel entrant par mois suffit à rentabiliser l&apos;investissement.
            </p>
          </div>
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="bg-ink p-6">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">{s.label}</dt>
                <dd className="mt-2 font-display text-xl font-semibold text-signal">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
