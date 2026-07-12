import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Démarrer mon projet — Devis gratuit en 24h | StudioCreativ",
  description:
    "Remplissez ce formulaire en 2 minutes — je vous réponds sous 24h. Formulaire, appel ou message, comme vous préférez.",
};

export default function ContactPage() {
  return (
    <section className="border-b border-hairline">
      <div className="mx-auto max-w-2xl px-6 py-20">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-signal">Contact</span>
          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Démarrons votre projet
          </h1>
          <p className="mt-4 text-muted">
            Remplissez ce formulaire en 2 minutes — je vous réponds sous 24h.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm">
          <a
            href="mailto:studiocreativmk@gmail.com"
            className="rounded-full border border-hairline px-4 py-2 font-medium text-paper transition hover:border-blueprint-soft hover:text-blueprint-soft"
          >
            ✉️ studiocreativmk@gmail.com
          </a>
        </div>

        <div className="mt-12 rounded-2xl border border-hairline bg-panel/50 p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
