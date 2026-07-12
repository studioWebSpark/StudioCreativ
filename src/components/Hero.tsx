import MagneticLink from "@/components/MagneticLink";
import CountUp from "@/components/CountUp";
import ShaderHero from "@/components/ShaderHero";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-hairline">
      <ShaderHero className="pointer-events-none absolute inset-0 h-full w-full" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(25,21,16,0.35) 0%, rgba(25,21,16,0.55) 55%, rgba(25,21,16,0.92) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
        <div className="fade-up mb-8 inline-flex items-center gap-2 rounded-full border border-hairline bg-ink/50 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-muted backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-signal pulse-dot" aria-hidden="true" />
          1 place disponible ce mois
        </div>

        <h1
          className="fade-up font-display text-4xl font-semibold leading-[1.08] tracking-tight text-paper sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "0.08s" }}
        >
          Votre site pro,
          <br />
          dessiné et livré{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(90deg, var(--color-blueprint-soft), var(--color-signal))",
            }}
          >
            en 7 jours.
          </span>
        </h1>

        <p
          className="fade-up mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
          style={{ animationDelay: "0.16s" }}
        >
          Artisan, commerçant, indépendant — je conçois votre site sur mesure, je le mets en ligne avec votre nom de domaine, je l&apos;optimise pour Google. Clé en main, dès 59&nbsp;€/mois.
        </p>

        <div
          className="fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "0.24s" }}
        >
          <MagneticLink
            href="#contact"
            className="rounded-full bg-signal px-7 py-3.5 text-center font-mono text-sm font-medium uppercase tracking-wider text-ink transition-colors hover:bg-signal-soft"
          >
            Démarrer mon projet
          </MagneticLink>
          <MagneticLink
            href="#contact"
            className="rounded-full border border-hairline bg-ink/40 px-7 py-3.5 text-center font-mono text-sm uppercase tracking-wider text-paper backdrop-blur transition-colors hover:border-blueprint-soft hover:text-blueprint-soft"
          >
            Réserver un appel — 2h
          </MagneticLink>
        </div>

        <p className="fade-up mt-5 font-mono text-xs text-muted" style={{ animationDelay: "0.3s" }}>
          Sans engagement après 6 mois · Le code vous appartient
        </p>

        <dl
          className="fade-up mx-auto mt-16 grid max-w-md grid-cols-3 gap-6 border-t border-hairline pt-8"
          style={{ animationDelay: "0.36s" }}
        >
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
    </section>
  );
}
