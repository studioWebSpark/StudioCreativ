import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import MagneticLink from "@/components/MagneticLink";
import { realisations } from "@/data/realisations";

export const metadata: Metadata = {
  title: "Réalisations — Sites web créés pour artisans et commerçants | StudioCreativ",
  description:
    "Des sites livrés en 7 jours pour des artisans et commerçants — conçus pour convertir des visiteurs en clients.",
};

export default function RealisationsPage() {
  const published = realisations.filter((r) => r.published);

  return (
    <>
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-signal">Réalisations</span>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Des sites qui travaillent pour leurs clients
          </h1>
          <p className="mt-4 text-muted">
            Chaque site est conçu pour convertir des visiteurs en clients — livré en 7 jours, clé en main.
          </p>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-20">
          {published.length === 0 ? (
            <div className="rounded-2xl border border-hairline bg-panel/50 p-12 text-center">
              <p className="text-muted">Les premières réalisations arrivent bientôt.</p>
              <MagneticLink
                href="/contact"
                className="mt-6 inline-block rounded-full bg-signal px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-signal-soft"
              >
                Démarrer mon projet →
              </MagneticLink>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2">
              {published.map((r) => (
                <Reveal key={r.slug}>
                  <TiltCard max={4} className="flex h-full flex-col rounded-2xl border border-hairline bg-panel/50 p-8">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline bg-ink/60 px-3 py-1 text-xs font-medium text-blueprint-soft">
                      ✓ Site réel
                    </span>
                    <h2 className="mt-5 font-display text-2xl font-semibold text-paper">{r.nomClient}</h2>
                    <p className="mt-1 text-sm text-muted">
                      {r.activite} — {r.ville} · Livré en 7 jours
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{r.description}</p>

                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-signal/30 bg-signal/[0.06] p-4">
                      <span className="mt-0.5 text-signal" aria-hidden="true">
                        ✓
                      </span>
                      <p className="text-sm leading-relaxed text-paper">
                        <span className="font-semibold">Résultat&nbsp;: </span>
                        {r.resultats}
                      </p>
                    </div>

                    <div className="mt-4 rounded-xl border border-hairline bg-ink/40 p-5">
                      <div className="flex gap-1 text-signal" aria-hidden="true">
                        {Array.from({ length: r.note }).map((_, i) => (
                          <span key={i}>★</span>
                        ))}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-paper">&ldquo;{r.temoignage}&rdquo;</p>
                      <p className="mt-3 text-xs font-semibold text-muted">{r.temoignageAuteur}</p>
                    </div>

                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-signal hover:text-blueprint-soft"
                    >
                      Visiter le site →
                    </a>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(217,119,87,0.16), transparent 65%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Votre site pourrait être le prochain
          </h2>
          <div className="mt-8">
            <MagneticLink
              href="/contact"
              className="inline-block rounded-full bg-signal px-7 py-3.5 text-center font-display text-sm font-semibold text-ink transition-colors hover:bg-signal-soft"
            >
              Démarrer mon projet →
            </MagneticLink>
          </div>
        </div>
      </section>
    </>
  );
}
