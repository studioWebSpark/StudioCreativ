import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Mentions légales | StudioCreativ",
  description: "Mentions légales de StudioCreativ — Kircil Mesut, Entrepreneur Individuel.",
};

export default function MentionsLegalesPage() {
  return (
    <LegalLayout title="Mentions légales">
      <div>
        <h2>Éditeur du site</h2>
        <p>
          KIRCIL MESUT, Entrepreneur Individuel
          <br />
          Rue des Records, 59650 Villeneuve-d&apos;Ascq
          <br />
          SIRET : 904 761 319 00022
          <br />
          Email : <a href="mailto:studiocreativmk@gmail.com">studiocreativmk@gmail.com</a>
          <br />
          TVA : non applicable — Art. 293 B du CGI
        </p>
      </div>

      <div>
        <h2>Hébergement</h2>
        <p>
          Vercel Inc.
          <br />
          340 Pine Street, Suite 603
          <br />
          San Francisco, CA 94104, USA
          <br />
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
            vercel.com
          </a>
        </p>
      </div>

      <div>
        <h2>Directeur de publication</h2>
        <p>KIRCIL MESUT</p>
      </div>

      <div>
        <h2>Propriété intellectuelle</h2>
        <p>
          Le contenu de ce site (textes, images, code) est la propriété de KIRCIL MESUT EI. Toute reproduction sans autorisation est interdite.
        </p>
      </div>
    </LegalLayout>
  );
}
