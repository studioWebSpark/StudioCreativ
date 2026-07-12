export default function Realisations() {
  return (
    <section id="realisations" className="border-b border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-signal">
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
            §05 — RÉALISATIONS
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Des sites qui travaillent pour leurs clients
          </h2>
          <p className="mt-4 text-muted">
            Chaque site est conçu pour convertir des visiteurs en clients.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <a
            href="https://travauxcentre.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-hairline bg-panel/50 p-8 transition hover:border-blueprint-soft"
          >
            <div className="blueprint-grid-fine pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-ink/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-blueprint-soft">
                ✓ Site réel
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-paper">
                TravauxCentre.fr
              </h3>
              <p className="mt-2 text-sm text-muted">
                Artisan multi-services — Lille · Livré en 7 jours
              </p>
            </div>
            <span className="relative mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal transition group-hover:gap-3">
              Visiter le site →
            </span>
          </a>

          <div className="flex flex-col justify-between rounded-sm border border-hairline bg-panel/50 p-8">
            <div>
              <div className="flex gap-1 text-signal" aria-hidden="true">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i}>{s}</span>
                ))}
              </div>
              <p className="mt-4 text-balance leading-relaxed text-paper">
                &ldquo;Un site Internet rapide et efficace avec un CRM intégré qui facilite vraiment mes démarches auprès de mes clients. Je n&apos;ai rien eu à gérer techniquement — tout était prêt en une semaine.&rdquo;
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3 border-t border-hairline pt-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline font-mono text-sm text-blueprint-soft">
                T
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-paper">Gérant de TravauxCentre</p>
                <p className="font-mono text-xs text-muted">Artisan BTP · travauxcentre.fr</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
