"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Je ne connais rien au digital, est-ce que ça pose un problème ?",
    a: "Non, c'est même la majorité de mes clients. Vous n'avez rien à installer ni à configurer : je m'occupe de tout, de la conception à la mise en ligne. Vous validez, je livre.",
  },
  {
    q: "Que se passe-t-il si je veux arrêter après 6 mois ?",
    a: "Vous êtes libre de partir sans frais de résiliation. Le code et le contenu du site vous appartiennent, vous pouvez les emporter où vous voulez.",
  },
  {
    q: "Qui est propriétaire du site ? Si j'arrête de payer, je perds tout ?",
    a: "Le site vous appartient dès sa mise en ligne. Si vous arrêtez de payer, l'hébergement et la maintenance s'arrêtent, mais le code reste le vôtre et peut être transféré ailleurs.",
  },
  {
    q: "Combien de temps pour livrer ?",
    a: "7 jours à compter de la réception de vos contenus (textes, photos, coordonnées). Certains projets simples peuvent être livrés plus vite.",
  },
  {
    q: "Vous intervenez où ?",
    a: "Partout en France — tout se fait à distance, par téléphone et visio. Aucun déplacement n'est nécessaire.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-hairline bg-panel/40">
      <div className="mx-auto max-w-3xl px-6 py-24">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-signal">
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
            §06 — FAQ
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Questions fréquentes
          </h2>
        </div>

        <div className="mt-12 divide-y divide-hairline border-y border-hairline">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-medium text-paper"
                >
                  {item.q}
                  <span
                    className={`shrink-0 font-mono text-lg text-signal transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-6 pr-8 text-sm leading-relaxed text-muted">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
