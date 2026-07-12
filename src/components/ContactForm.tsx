"use client";

import { useState } from "react";

const secteurs = ["BTP", "Restauration", "Beauté / Bien-être", "Commerce", "Autre"];
const formules = ["Starter", "Pro", "Premium", "Je ne sais pas encore"];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const prenom = data.get("prenom");
    const nom = data.get("nom");
    const email = data.get("email");
    const telephone = data.get("telephone") || "—";
    const secteur = data.get("secteur");
    const formule = data.get("formule") || "Je ne sais pas encore";
    const siteExistant = data.get("site_existant");
    const besoin = data.get("besoin");

    const body = [
      `Prénom : ${prenom}`,
      `Nom : ${nom}`,
      `Email : ${email}`,
      `Téléphone : ${telephone}`,
      `Secteur d'activité : ${secteur}`,
      `Formule qui l'intéresse : ${formule}`,
      `Site existant : ${siteExistant}`,
      "",
      `Besoin :`,
      `${besoin}`,
    ].join("\n");

    const mailto = `mailto:studiocreativmk@gmail.com?subject=${encodeURIComponent(
      `Nouvelle demande — ${prenom} ${nom}`
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="fade-up rounded-2xl border border-signal bg-panel-2 p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-signal text-ink">
          ✓
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-paper">
          Votre client mail va s&apos;ouvrir
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Un message pré-rempli avec vos informations est prêt à être envoyé à studiocreativmk@gmail.com. Si rien ne s&apos;ouvre, écrivez-moi directement à cette adresse — je réponds sous 24h.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-sm font-semibold text-signal hover:text-blueprint-soft"
        >
          ← Modifier ma demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Prénom" required>
          <input
            name="prenom"
            required
            type="text"
            className="w-full rounded-xl border border-hairline bg-panel/60 px-4 py-3 text-sm text-paper outline-none transition focus:border-signal"
          />
        </Field>
        <Field label="Nom" required>
          <input
            name="nom"
            required
            type="text"
            className="w-full rounded-xl border border-hairline bg-panel/60 px-4 py-3 text-sm text-paper outline-none transition focus:border-signal"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email" required>
          <input
            name="email"
            required
            type="email"
            className="w-full rounded-xl border border-hairline bg-panel/60 px-4 py-3 text-sm text-paper outline-none transition focus:border-signal"
          />
        </Field>
        <Field label="Téléphone">
          <input
            name="telephone"
            type="tel"
            className="w-full rounded-xl border border-hairline bg-panel/60 px-4 py-3 text-sm text-paper outline-none transition focus:border-signal"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Secteur d'activité" required>
          <select
            name="secteur"
            required
            defaultValue=""
            className="w-full rounded-xl border border-hairline bg-panel/60 px-4 py-3 text-sm text-paper outline-none transition focus:border-signal"
          >
            <option value="" disabled>
              Choisissez votre secteur
            </option>
            {secteurs.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Formule qui vous intéresse">
          <select
            name="formule"
            defaultValue=""
            className="w-full rounded-xl border border-hairline bg-panel/60 px-4 py-3 text-sm text-paper outline-none transition focus:border-signal"
          >
            <option value="" disabled>
              Choisissez une formule
            </option>
            {formules.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-paper">
          Avez-vous déjà un site web ? <span className="text-signal">*</span>
        </legend>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-muted">
            <input type="radio" name="site_existant" value="Oui" required className="accent-[color:var(--color-signal)]" />
            Oui
          </label>
          <label className="flex items-center gap-2 text-sm text-muted">
            <input type="radio" name="site_existant" value="Non" required className="accent-[color:var(--color-signal)]" />
            Non
          </label>
        </div>
      </fieldset>

      <Field label="Votre besoin en quelques mots" required>
        <textarea
          name="besoin"
          required
          rows={4}
          className="w-full resize-none rounded-xl border border-hairline bg-panel/60 px-4 py-3 text-sm text-paper outline-none transition focus:border-signal"
        />
      </Field>

      <button
        type="submit"
        className="w-full rounded-full bg-signal px-6 py-3.5 text-center font-display text-sm font-semibold text-ink transition-colors hover:bg-signal-soft"
      >
        Envoyer ma demande →
      </button>
      <p className="text-center text-xs text-muted">
        Je vous réponds sous 24h · Vos données sont confidentielles
      </p>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-paper">
        {label} {required && <span className="text-signal">*</span>}
      </span>
      {children}
    </label>
  );
}
