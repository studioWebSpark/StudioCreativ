import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente | StudioCreativ",
  description: "Conditions Générales de Vente de StudioCreativ.",
};

export default function CgvPage() {
  return (
    <LegalLayout
      title="Conditions Générales de Vente"
      updated="KIRCIL MESUT — StudioCreativ · SIRET 904 761 319 00022 · Dernière mise à jour : juin 2026"
    >
      <div>
        <h2>1. Objet</h2>
        <p>
          Les présentes CGV régissent les prestations de création et maintenance de sites web proposées par StudioCreativ à tout client professionnel ou particulier.
        </p>
      </div>
      <div>
        <h2>2. Prestations</h2>
        <p>
          Trois formules disponibles : Starter (299€ + 59€/mois), Pro (599€ + 89€/mois), Premium (990€ + 139€/mois). Le détail de chaque formule est précisé sur le site et dans le devis signé.
        </p>
      </div>
      <div>
        <h2>3. Devis et commande</h2>
        <p>
          Toute prestation fait l&apos;objet d&apos;un devis écrit. La commande est validée par la signature du devis et le règlement de l&apos;acompte. Le devis est valable 30 jours.
        </p>
      </div>
      <div>
        <h2>4. Tarifs et paiement</h2>
        <p>
          TVA non applicable (Art. 293 B du CGI). Frais de création : facturés à la signature (acompte 50%) et à la livraison (solde 50%). Abonnement mensuel : prélevé le 1er de chaque mois. Tout retard de paiement entraîne des pénalités de 3× le taux légal.
        </p>
      </div>
      <div>
        <h2>5. Délais</h2>
        <p>
          Délai indicatif : 7 jours pour Starter, 2 à 3 semaines pour Pro et Premium, à compter de la réception de l&apos;ensemble des éléments client.
        </p>
      </div>
      <div>
        <h2>6. Engagement et résiliation</h2>
        <p>
          Engagement minimum de 6 mois. Après cette période, résiliation possible par email avec 30 jours de préavis. Aucun frais de résiliation.
        </p>
      </div>
      <div>
        <h2>7. Propriété intellectuelle</h2>
        <p>
          Le client est propriétaire du code source livré après règlement intégral. StudioCreativ conserve le droit de mentionner la réalisation dans son portfolio.
        </p>
      </div>
      <div>
        <h2>8. Hébergement et continuité</h2>
        <p>
          En cas de résiliation, le client récupère l&apos;intégralité des fichiers sources. L&apos;hébergement est maintenu jusqu&apos;à la fin de la période en cours.
        </p>
      </div>
      <div>
        <h2>9. Responsabilité</h2>
        <p>
          StudioCreativ ne peut être tenu responsable des contenus fournis par le client, des interruptions liées à l&apos;hébergeur (Vercel), ni des évolutions des algorithmes des moteurs de recherche.
        </p>
      </div>
      <div>
        <h2>10. Données personnelles</h2>
        <p>
          Traitement conforme au RGPD. Données utilisées uniquement pour l&apos;exécution des prestations. Droit d&apos;accès, rectification et suppression : <a href="mailto:studiocreativmk@gmail.com">studiocreativmk@gmail.com</a>
        </p>
      </div>
      <div>
        <h2>11. Litiges</h2>
        <p>
          En cas de litige, une solution amiable sera recherchée avant tout recours judiciaire. À défaut, le Tribunal de Commerce de Lille sera seul compétent.
        </p>
      </div>
    </LegalLayout>
  );
}
