import type { Metadata } from "next";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import MagneticLink from "@/components/MagneticLink";

export const metadata: Metadata = {
  title: "À propos — Mesut Kircil, créateur de sites web pour artisans | StudioCreativ",
  description:
    "Mesut Kircil, développeur web à Villeneuve-d'Ascq — le parcours et la promesse derrière StudioCreativ.",
};

const stats = [
  { value: "28 ans", label: "basé à Villeneuve-d'Ascq" },
  { value: "+2 ans", label: "d'expérience freelance" },
  { value: "100%", label: "propriété du code livré" },
];

const sections = [
  {
    title: "Mon parcours",
    body: "Formation développeur web, puis plus de deux ans de freelance à créer des sites pour des clients locaux. J'ai vu des artisans talentueux perdre des clients faute d'une présence en ligne correcte — ou payer trop cher pour un résultat médiocre. C'est pour ça que j'ai créé StudioCreativ.",
  },
  {
    title: "Ma promesse",
    body: "Un site pro, livré vite, à un coût raisonnable — et qui vous ramène vraiment des contacts. Pas juste une belle vitrine, un outil qui travaille pour vous 24h/24, visible sur Google dès le premier jour.",
  },
  {
    title: "Ce qui me différencie",
    body: "Je n'utilise pas WordPress. Je code sur-mesure avec des technologies modernes (Next.js) qui donnent des sites plus rapides, plus sécurisés, et mieux référencés. Nom de domaine, SEO et Google Search Console inclus dans les 7 jours. Et je reste disponible après la livraison.",
  },
];

export default function AProposPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-hairline">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(217,119,87,0.14), transparent 65%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center md:py-28">
          <span className="fade-up inline-flex items-center gap-2 rounded-full border border-hairline bg-panel/60 px-4 py-1.5 text-[11px] font-medium uppercase tracking-widest text-muted">
            Villeneuve-d&apos;Ascq (59)
          </span>
          <h1
            className="fade-up mt-6 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl"
            style={{ animationDelay: "0.08s" }}
          >
            Mesut Kircil — développeur web à Villeneuve-d&apos;Ascq
          </h1>
          <p
            className="fade-up mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "0.16s" }}
          >
            J&apos;ai 28 ans, je vis à Villeneuve-d&apos;Ascq, et une chose m&apos;a toujours choqué&nbsp;: des artisans et commerçants excellents dans leur métier, invisibles sur le web.
          </p>
          <p
            className="fade-up mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "0.22s" }}
          >
            J&apos;ai créé StudioCreativ pour changer ça. Vous vous occupez de votre métier, je m&apos;occupe du reste — site pro, nom de domaine, SEO et Google Search Console, livré en 7 jours, à un prix que vous pouvez vous permettre.
          </p>
          <p
            className="fade-up mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "0.28s" }}
          >
            Une fois en ligne, votre site travaille pour vous 24h/24, 7j/7 — visible sur Google, accessible à n&apos;importe quel client, à n&apos;importe quel moment. Même pendant que vous dormez.
          </p>

          <dl
            className="fade-up mx-auto mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-hairline pt-8"
            style={{ animationDelay: "0.4s" }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-2xl font-semibold text-paper">
                  <CountUp value={s.value} />
                </dd>
                <dt className="mt-1 text-[11px] uppercase tracking-widest text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <div className="space-y-14">
            {sections.map((s) => (
              <Reveal key={s.title}>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-paper">{s.title}</h2>
                  <p className="mt-4 leading-relaxed text-muted">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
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
            Travaillons ensemble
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
