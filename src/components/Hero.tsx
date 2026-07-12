import MagneticLink from "@/components/MagneticLink";
import CountUp from "@/components/CountUp";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-hairline">
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(61,107,255,0.16), transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <div className="fade-up mb-8 inline-flex items-center gap-2 rounded-sm border border-hairline bg-panel/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-signal pulse-dot" aria-hidden="true" />
            1 place disponible ce mois
          </div>

          <h1 className="fade-up font-display text-4xl font-semibold leading-[1.05] tracking-tight text-paper sm:text-5xl lg:text-[3.4rem]" style={{ animationDelay: "0.08s" }}>
            Votre site pro,
            <br />
            dessiné et livré
            <br />
            en <span className="text-blueprint-soft">7 jours.</span>
          </h1>

          <p className="fade-up mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg" style={{ animationDelay: "0.16s" }}>
            Artisan, commerçant, indépendant — je conçois votre site sur mesure, je le mets en ligne avec votre nom de domaine, je l&apos;optimise pour Google. Clé en main, dès 59&nbsp;€/mois.
          </p>

          <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.24s" }}>
            <MagneticLink
              href="#contact"
              className="rounded-sm bg-signal px-6 py-3.5 text-center font-mono text-sm font-medium uppercase tracking-wider text-ink transition-colors hover:bg-signal-soft"
            >
              Démarrer mon projet
            </MagneticLink>
            <MagneticLink
              href="#contact"
              className="rounded-sm border border-hairline px-6 py-3.5 text-center font-mono text-sm uppercase tracking-wider text-paper transition-colors hover:border-blueprint-soft hover:text-blueprint-soft"
            >
              Réserver un appel — 2h
            </MagneticLink>
          </div>

          <p className="fade-up mt-5 font-mono text-xs text-muted" style={{ animationDelay: "0.3s" }}>
            Sans engagement après 6 mois · Le code vous appartient
          </p>

          <dl className="fade-up mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-hairline pt-8" style={{ animationDelay: "0.36s" }}>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">Délai</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-paper">
                <CountUp value="7" /> jours
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">Engagement</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-paper">
                <CountUp value="6" /> mois
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">Propriété</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-paper">
                <CountUp value="100%" />
              </dd>
            </div>
          </dl>
        </div>

        <BlueprintFrame />
      </div>
    </section>
  );
}

function BlueprintFrame() {
  return (
    <div className="fade-up relative mx-auto w-full max-w-md" style={{ animationDelay: "0.2s" }}>
      <svg
        viewBox="0 0 420 460"
        className="w-full"
        aria-hidden="true"
        role="presentation"
      >
        <rect
          x="20"
          y="20"
          width="380"
          height="420"
          rx="2"
          fill="none"
          stroke="var(--color-blueprint)"
          strokeWidth="1.5"
          className="trace-path"
        />
        {/* corner ticks */}
        {[
          [20, 20],
          [400, 20],
          [20, 440],
          [400, 440],
        ].map(([x, y], i) => (
          <g key={i} stroke="var(--color-blueprint-soft)" strokeWidth="1.5">
            <line x1={x - 6} y1={y} x2={x + 6} y2={y} />
            <line x1={x} y1={y - 6} x2={x} y2={y + 6} />
          </g>
        ))}

        {/* window chrome */}
        <g className="trace-path trace-path-delay">
          <line x1="20" y1="58" x2="400" y2="58" stroke="var(--color-blueprint-dim)" strokeWidth="1" />
          <circle cx="38" cy="39" r="4" fill="none" stroke="var(--color-blueprint-soft)" strokeWidth="1.2" />
          <circle cx="54" cy="39" r="4" fill="none" stroke="var(--color-blueprint-soft)" strokeWidth="1.2" />
          <circle cx="70" cy="39" r="4" fill="none" stroke="var(--color-blueprint-soft)" strokeWidth="1.2" />
        </g>

        {/* content blocks being "drafted" */}
        <g className="trace-path trace-path-delay" stroke="var(--color-blueprint-soft)" strokeWidth="1" fill="none">
          <rect x="44" y="86" width="180" height="14" />
          <rect x="44" y="112" width="260" height="8" />
          <rect x="44" y="128" width="220" height="8" />
          <rect x="44" y="158" width="120" height="34" />
          <rect x="176" y="158" width="120" height="34" />
          <rect x="308" y="158" width="72" height="34" />
        </g>

        {/* dimension line */}
        <g stroke="var(--color-signal)" strokeWidth="1" className="trace-path" style={{ animationDelay: "0.6s" }}>
          <line x1="20" y1="410" x2="400" y2="410" />
          <line x1="20" y1="404" x2="20" y2="416" />
          <line x1="400" y1="404" x2="400" y2="416" />
        </g>
        <text x="210" y="430" textAnchor="middle" fill="var(--color-signal)" fontFamily="var(--font-mono)" fontSize="11">
          97 / 100 — LIGHTHOUSE
        </text>

        <text x="20" y="14" fill="var(--color-muted)" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.08em">
          FIG. 01 — VOTRE SITE
        </text>
        <text x="400" y="14" textAnchor="end" fill="var(--color-muted)" fontFamily="var(--font-mono)" fontSize="10" letterSpacing="0.08em">
          REV — A
        </text>
      </svg>
    </div>
  );
}
