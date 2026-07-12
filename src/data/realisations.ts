export type Realisation = {
  slug: string;
  nomClient: string;
  activite: string;
  ville: string;
  url: string;
  description: string;
  resultats: string;
  temoignage: string;
  temoignageAuteur: string;
  note: number;
  published: boolean;
};

export const realisations: Realisation[] = [
  {
    slug: "travauxcentre",
    nomClient: "TravauxCentre",
    activite: "Artisan multi-services (BTP)",
    ville: "Lille",
    url: "https://travauxcentre.fr",
    description:
      "Artisan multi-services basé à Lille — besoin d'une présence en ligne crédible et d'un moyen simple de gérer les demandes clients.",
    resultats: "Site sur-mesure avec CRM intégré, livré en 7 jours, en ligne et référencé.",
    temoignage:
      "Un site Internet rapide et efficace avec un CRM intégré qui facilite vraiment mes démarches auprès de mes clients. Je n'ai rien eu à gérer techniquement — tout était prêt en une semaine. Je recommande sans hésiter.",
    temoignageAuteur: "Gérant de TravauxCentre",
    note: 5,
    published: true,
  },
];
