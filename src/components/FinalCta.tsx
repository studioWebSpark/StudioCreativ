import MagneticLink from "@/components/MagneticLink";

export default function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(217,119,87,0.18), transparent 65%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
          Prêt à avoir un site qui vous ramène des clients ?
        </h2>
        <p className="mt-4 text-muted">
          Dites-moi en 2 minutes ce dont vous avez besoin — je vous réponds sous 24h.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <MagneticLink
            href="mailto:contact@studiocreativ.fr"
            className="rounded-full bg-signal px-7 py-3.5 text-center font-display text-sm font-semibold text-ink transition-colors hover:bg-signal-soft"
          >
            Démarrer mon projet →
          </MagneticLink>
          <MagneticLink
            href="mailto:contact@studiocreativ.fr?subject=R%C3%A9server%20un%20appel"
            className="rounded-full border border-hairline px-7 py-3.5 text-center font-display text-sm font-semibold text-paper transition-colors hover:border-blueprint-soft hover:text-blueprint-soft"
          >
            📞 Réserver un appel sous 2h
          </MagneticLink>
        </div>
        <p className="mt-5 text-xs text-muted">
          Réponse sous 24h · Sans engagement avant signature
        </p>
      </div>
    </section>
  );
}
