export type PricingTier = {
  name: string;
  price: string;
  period: string;
  minutes: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const pricingTiers: PricingTier[] = [
  {
    name: "Free",
    price: "0€",
    period: "",
    minutes: "60 min générées / mois",
    description: "Pour éditer votre premier post et voir si le format tient la route.",
    features: [
      "1 source à la fois",
      "Voix par défaut",
      "Export MP3",
      "Filigrane de marque en fin d'épisode",
    ],
    cta: "Commencer gratuitement",
  },
  {
    name: "Starter",
    price: "8€",
    period: "/mois",
    minutes: "180 min générées / mois",
    description: "Pour republier chaque nouveau post en épisode, sans y penser.",
    features: [
      "Sources illimitées",
      "Choix de voix",
      "Export MP3 + flux RSS privé",
      "Sans filigrane",
    ],
    cta: "Passer à Starter",
  },
  {
    name: "Plus",
    price: "19€",
    period: "/mois",
    minutes: "600 min générées / mois",
    description: "Pour transformer aussi votre archive, pas seulement vos nouveaux posts.",
    features: [
      "Tout Starter",
      "Import d'archive complète",
      "Chapitres cliquables personnalisés",
      "Player embarquable sur votre site",
    ],
    cta: "Passer à Plus",
    featured: true,
  },
  {
    name: "Pro",
    price: "39€",
    period: "/mois",
    minutes: "1 800 min générées / mois",
    description: "Pour les auteurs qui vivent de leur newsletter et de leur audience.",
    features: [
      "Tout Plus",
      "Voix personnalisée dédiée",
      "Distribution multi-flux (RSS, Spotify, Apple)",
      "Support prioritaire",
    ],
    cta: "Passer à Pro",
  },
];

export const pricingFaq = [
  {
    q: "Que se passe-t-il si je dépasse mes minutes du mois ?",
    a: "On vous prévient avant. Vous pouvez générer un épisode supplémentaire à l'unité ou attendre le renouvellement du mois suivant — aucun prélèvement surprise.",
  },
  {
    q: "Puis-je annuler à tout moment ?",
    a: "Oui, en un clic depuis votre compte. L'abonnement reste actif jusqu'à la fin de la période déjà payée.",
  },
  {
    q: "Les épisodes m'appartiennent-ils ?",
    a: "Oui, entièrement. Vous pouvez les publier où vous voulez, y compris hors de Knowledgeable.",
  },
  {
    q: "Proposez-vous une remise annuelle ?",
    a: "Oui, deux mois offerts sur tous les plans payants en facturation annuelle — activable depuis votre compte.",
  },
];
