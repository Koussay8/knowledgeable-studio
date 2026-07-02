export type Episode = {
  title: string;
  source: string;
  author: string;
  duration: string;
  category: "Tech" | "Écriture" | "Business" | "Culture";
};

export const episodes: Episode[] = [
  {
    title: "Pourquoi j'ai arrêté d'optimiser mon workflow",
    source: "Newsletter personnelle",
    author: "Camille R.",
    duration: "9 min",
    category: "Écriture",
  },
  {
    title: "Le modèle économique que personne ne copie",
    source: "Article de blog",
    author: "Julien M.",
    duration: "14 min",
    category: "Business",
  },
  {
    title: "Ce que trois ans de veille m'ont appris",
    source: "Archive complète",
    author: "Sarah D.",
    duration: "22 min",
    category: "Tech",
  },
  {
    title: "La dernière fois que j'ai eu raison trop tôt",
    source: "Newsletter Ghost",
    author: "Camille R.",
    duration: "11 min",
    category: "Culture",
  },
  {
    title: "Un post que je pensais mineur",
    source: "Article Substack",
    author: "Julien M.",
    duration: "7 min",
    category: "Écriture",
  },
  {
    title: "Le rapport que personne ne lisait jusqu'au bout",
    source: "PDF importé",
    author: "Sarah D.",
    duration: "18 min",
    category: "Business",
  },
];

export const categories = [
  "Tous",
  "Écriture",
  "Tech",
  "Business",
  "Culture",
] as const;
