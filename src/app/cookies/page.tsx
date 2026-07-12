import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Politique de cookies | StudioCreativ",
  description: "Politique de cookies de StudioCreativ.",
};

export default function CookiesPage() {
  return (
    <LegalLayout title="Politique de cookies">
      <div>
        <h2>Cookies utilisés</h2>
        <p>StudioCreativ utilise des cookies pour :</p>
        <p>Cookies strictement nécessaires : fonctionnement du site (session, sécurité)</p>
        <p>Cookies analytiques : Google Analytics 4 (avec votre consentement)</p>
      </div>
      <div>
        <h2>Votre choix</h2>
        <p>
          Vous pouvez refuser les cookies analytiques sans impact sur votre navigation. Vos préférences sont mémorisées pendant 12 mois.
        </p>
      </div>
      <div>
        <h2>Exercer vos droits</h2>
        <p>
          Pour toute question ou pour exercer vos droits RGPD (accès, rectification, suppression) : <a href="mailto:studiocreativmk@gmail.com">studiocreativmk@gmail.com</a>
        </p>
      </div>
    </LegalLayout>
  );
}
